import { createHmac } from "node:crypto";
import { config } from "@/lib/config";
import type { SqliteDatabase } from "@/lib/db";

export type AntispamStatus = "pending" | "success";

export type AntispamTtlConfig = {
  pendingStaleMs: number;
  duplicatePendingTtlMs: number;
  duplicateTtlMs: number;
  idempotencyTtlMs: number;
};

export const DEFAULT_ANTISPAM_TTL_CONFIG: AntispamTtlConfig = {
  pendingStaleMs: config.ttl.pendingStaleMs,
  duplicatePendingTtlMs: config.ttl.duplicatePendingTtlMs,
  duplicateTtlMs: config.ttl.duplicateTtlMs,
  idempotencyTtlMs: config.ttl.idempotencyTtlMs,
};

export const EMPTY_RESPONSE_JSON = "{}";

export type DuplicateFingerprintFields = {
  normalizedPhone: string;
  sortedObjectIds: readonly string[];
  checkIn: string;
  checkOut: string;
  guests: number;
  birthday: boolean;
  normalizedFullName: string;
  lowercasedEmail: string;
};

export type AcquireAntispamLocksInput = {
  db: SqliteDatabase;
  idempotencyKey: string;
  fingerprint: string;
  now?: number;
  ttlConfig?: AntispamTtlConfig;
};

export type AcquireAntispamLocksResult =
  | {
      ok: true;
      state: "acquired";
      acquiredAt: number;
    }
  | {
      ok: true;
      state: "replayed";
      bookingId: string;
      responseJson: string;
    }
  | {
      ok: false;
      reason: "idempotency_pending" | "duplicate_pending" | "duplicate_success";
    };

export type MarkAntispamSuccessInput = {
  db: SqliteDatabase;
  idempotencyKey: string;
  fingerprint: string;
  bookingId: string;
  responseJson: string;
  now?: number;
  ttlConfig?: AntispamTtlConfig;
};

export type ReleaseAntispamPendingInput = {
  db: SqliteDatabase;
  idempotencyKey: string;
  fingerprint: string;
  acquiredAt: number;
};

interface IdempotencyRow {
  status: AntispamStatus;
  booking_id: string | null;
  response_json: string;
  created_at: number;
  expires_at: number;
}

interface DuplicateRow {
  status: AntispamStatus;
  booking_id: string | null;
  response_json: string;
  created_at: number;
  expires_at: number;
}

export function isHoneypotFilled(value: string): boolean {
  return value.trim().length > 0;
}

export function buildCanonicalFingerprintPayload(
  fields: DuplicateFingerprintFields,
): string | null {
  if (!Number.isSafeInteger(fields.guests) || fields.guests < 0) {
    return null;
  }

  const hasUnsafeObjectId = fields.sortedObjectIds.some(
    (objectId) => objectId.includes(",") || objectId.includes("|"),
  );

  if (hasUnsafeObjectId) {
    return null;
  }

  const parts = [
    fields.normalizedPhone,
    fields.sortedObjectIds.join(","),
    fields.checkIn,
    fields.checkOut,
    String(fields.guests),
    fields.birthday ? "1" : "0",
    fields.normalizedFullName,
    fields.lowercasedEmail,
  ];

  const hasSeparator = parts.some((part) => part.includes("|"));

  if (hasSeparator) {
    return null;
  }

  return parts.join("|");
}

export function computeDuplicateFingerprint(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload, "utf8").digest("hex");
}

export function createDuplicateFingerprint(
  fields: DuplicateFingerprintFields,
  secret: string,
): string | null {
  const payload = buildCanonicalFingerprintPayload(fields);

  if (payload === null) {
    return null;
  }

  return computeDuplicateFingerprint(payload, secret);
}

export function runInImmediateTransaction<T>(db: SqliteDatabase, fn: () => T): T {
  db.exec("BEGIN IMMEDIATE");

  try {
    const result = fn();
    db.exec("COMMIT");
    return result;
  } catch (error) {
    try {
      db.exec("ROLLBACK");
    } catch {
      /* Rollback failure is intentionally ignored. */
    }

    throw error;
  }
}

function cleanupExpiredWithinTransaction(db: SqliteDatabase, now: number): void {
  db.prepare("DELETE FROM idempotency WHERE expires_at < ?").run(now);
  db.prepare("DELETE FROM duplicates WHERE expires_at < ?").run(now);
}

export function cleanupExpiredAntispam(db: SqliteDatabase, now: number = Date.now()): void {
  runInImmediateTransaction(db, () => {
    cleanupExpiredWithinTransaction(db, now);
  });
}

export function acquireAntispamLocks(input: AcquireAntispamLocksInput): AcquireAntispamLocksResult {
  const now = input.now ?? Date.now();
  const ttl = input.ttlConfig ?? DEFAULT_ANTISPAM_TTL_CONFIG;

  return runInImmediateTransaction<AcquireAntispamLocksResult>(input.db, () => {
    cleanupExpiredWithinTransaction(input.db, now);

    const idempotencyRow = input.db
      .prepare(
        `
          SELECT status, booking_id, response_json, created_at, expires_at
          FROM idempotency
          WHERE idempotency_key = ?
        `,
      )
      .get(input.idempotencyKey) as IdempotencyRow | undefined;

    if (idempotencyRow) {
      if (idempotencyRow.expires_at < now) {
        input.db
          .prepare("DELETE FROM idempotency WHERE idempotency_key = ?")
          .run(input.idempotencyKey);
      } else if (idempotencyRow.status === "success") {
        return {
          ok: true,
          state: "replayed",
          bookingId: idempotencyRow.booking_id ?? "",
          responseJson: idempotencyRow.response_json,
        };
      } else if (idempotencyRow.expires_at <= now) {
        input.db
          .prepare("DELETE FROM idempotency WHERE idempotency_key = ? AND status = ?")
          .run(input.idempotencyKey, "pending");
      } else {
        return {
          ok: false,
          reason: "idempotency_pending",
        };
      }
    }

    const duplicateRow = input.db
      .prepare(
        `
          SELECT status, booking_id, response_json, created_at, expires_at
          FROM duplicates
          WHERE fingerprint = ?
        `,
      )
      .get(input.fingerprint) as DuplicateRow | undefined;

    if (duplicateRow) {
      if (duplicateRow.expires_at < now) {
        input.db.prepare("DELETE FROM duplicates WHERE fingerprint = ?").run(input.fingerprint);
      } else if (duplicateRow.status === "success") {
        return {
          ok: false,
          reason: "duplicate_success",
        };
      } else if (duplicateRow.expires_at <= now) {
        input.db
          .prepare("DELETE FROM duplicates WHERE fingerprint = ? AND status = ?")
          .run(input.fingerprint, "pending");
      } else {
        return {
          ok: false,
          reason: "duplicate_pending",
        };
      }
    }

    input.db
      .prepare(
        `
          INSERT INTO idempotency (
            idempotency_key,
            status,
            booking_id,
            response_json,
            created_at,
            expires_at
          )
          VALUES (?, ?, NULL, ?, ?, ?)
        `,
      )
      .run(input.idempotencyKey, "pending", EMPTY_RESPONSE_JSON, now, now + ttl.pendingStaleMs);

    input.db
      .prepare(
        `
          INSERT INTO duplicates (
            fingerprint,
            status,
            booking_id,
            response_json,
            created_at,
            expires_at
          )
          VALUES (?, ?, NULL, ?, ?, ?)
        `,
      )
      .run(input.fingerprint, "pending", EMPTY_RESPONSE_JSON, now, now + ttl.duplicatePendingTtlMs);

    return {
      ok: true,
      state: "acquired",
      acquiredAt: now,
    };
  });
}

export function markAntispamSuccess(input: MarkAntispamSuccessInput): void {
  const now = input.now ?? Date.now();
  const ttl = input.ttlConfig ?? DEFAULT_ANTISPAM_TTL_CONFIG;

  runInImmediateTransaction(input.db, () => {
    const idempotencyUpdate = input.db
      .prepare(
        `
          UPDATE idempotency
          SET
            status = 'success',
            booking_id = ?,
            response_json = ?,
            expires_at = ?
          WHERE idempotency_key = ?
            AND status = 'pending'
        `,
      )
      .run(input.bookingId, input.responseJson, now + ttl.idempotencyTtlMs, input.idempotencyKey);

    if (idempotencyUpdate.changes === 0) {
      input.db
        .prepare(
          `
            INSERT INTO idempotency (
              idempotency_key,
              status,
              booking_id,
              response_json,
              created_at,
              expires_at
            )
            VALUES (?, 'success', ?, ?, ?, ?)
            ON CONFLICT(idempotency_key) DO UPDATE SET
              status = 'success',
              booking_id = excluded.booking_id,
              response_json = excluded.response_json,
              expires_at = excluded.expires_at
          `,
        )
        .run(
          input.idempotencyKey,
          input.bookingId,
          input.responseJson,
          now,
          now + ttl.idempotencyTtlMs,
        );
    }

    const duplicateUpdate = input.db
      .prepare(
        `
          UPDATE duplicates
          SET
            status = 'success',
            booking_id = ?,
            response_json = ?,
            expires_at = ?
          WHERE fingerprint = ?
            AND status = 'pending'
        `,
      )
      .run(input.bookingId, input.responseJson, now + ttl.duplicateTtlMs, input.fingerprint);

    if (duplicateUpdate.changes === 0) {
      input.db
        .prepare(
          `
            INSERT INTO duplicates (
              fingerprint,
              status,
              booking_id,
              response_json,
              created_at,
              expires_at
            )
            VALUES (?, 'success', ?, ?, ?, ?)
            ON CONFLICT(fingerprint) DO UPDATE SET
              status = 'success',
              booking_id = excluded.booking_id,
              response_json = excluded.response_json,
              expires_at = excluded.expires_at
          `,
        )
        .run(input.fingerprint, input.bookingId, input.responseJson, now, now + ttl.duplicateTtlMs);
    }
  });
}

export function releaseAntispamPending(input: ReleaseAntispamPendingInput): void {
  runInImmediateTransaction(input.db, () => {
    input.db
      .prepare(
        "DELETE FROM idempotency WHERE idempotency_key = ? AND status = ? AND created_at = ?",
      )
      .run(input.idempotencyKey, "pending", input.acquiredAt);

    input.db
      .prepare("DELETE FROM duplicates WHERE fingerprint = ? AND status = ? AND created_at = ?")
      .run(input.fingerprint, "pending", input.acquiredAt);
  });
}
