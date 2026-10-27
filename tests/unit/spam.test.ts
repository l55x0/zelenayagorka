import { afterEach, describe, expect, it } from "vitest";
import { createDatabase, type SqliteDatabase } from "@/lib/db";
import {
  acquireAntispamLocks,
  buildCanonicalFingerprintPayload,
  cleanupExpiredAntispam,
  computeDuplicateFingerprint,
  createDuplicateFingerprint,
  isHoneypotFilled,
  markAntispamSuccess,
  releaseAntispamPending,
  runInImmediateTransaction,
  type AntispamTtlConfig,
  type DuplicateFingerprintFields,
} from "@/lib/spam";
import { HONEYPOT_BOOKING_ID } from "@/lib/uuid";

const openedDatabases: SqliteDatabase[] = [];

function createTestDatabase(): SqliteDatabase {
  const db = createDatabase(":memory:");
  openedDatabases.push(db);
  return db;
}

afterEach(() => {
  const databases = openedDatabases.splice(0).reverse();

  for (const db of databases) {
    try {
      db.close();
    } catch {
      /* Ignore close failures during test cleanup. */
    }
  }
});

interface CountRow {
  count: number;
}

function countIdempotency(db: SqliteDatabase): number {
  const row = db.prepare("SELECT COUNT(*) AS count FROM idempotency").get() as CountRow;
  return row.count;
}

function countDuplicates(db: SqliteDatabase): number {
  const row = db.prepare("SELECT COUNT(*) AS count FROM duplicates").get() as CountRow;
  return row.count;
}

const ttl: AntispamTtlConfig = {
  pendingStaleMs: 100,
  duplicatePendingTtlMs: 120,
  duplicateTtlMs: 300,
  idempotencyTtlMs: 1000,
};

const fingerprintFields: DuplicateFingerprintFields = {
  normalizedPhone: "+79991234567",
  sortedObjectIds: ["additional-services", "cottage-1"],
  checkIn: "2026-10-23",
  checkOut: "2026-10-24",
  guests: 2,
  birthday: true,
  normalizedFullName: "Иван Петров",
  lowercasedEmail: "test@example.com",
};

describe("spam", () => {
  it("detects honeypot values", () => {
    expect(isHoneypotFilled("")).toBe(false);
    expect(isHoneypotFilled("   ")).toBe(false);
    expect(isHoneypotFilled("example.com")).toBe(true);
  });

  it("honeypot path does not write to antispam database", () => {
    const db = createTestDatabase();
    const website = "spam-site";

    const result = isHoneypotFilled(website)
      ? { ok: true, bookingId: HONEYPOT_BOOKING_ID }
      : acquireAntispamLocks({
          db,
          idempotencyKey: "key-1",
          fingerprint: "fp-1",
          now: 1000,
          ttlConfig: ttl,
        });

    expect(result).toEqual({
      ok: true,
      bookingId: HONEYPOT_BOOKING_ID,
    });

    expect(countIdempotency(db)).toBe(0);
    expect(countDuplicates(db)).toBe(0);
  });

  it("builds canonical fingerprint payload", () => {
    const payload = buildCanonicalFingerprintPayload(fingerprintFields);

    expect(payload).toBe(
      "+79991234567|additional-services,cottage-1|2026-10-23|2026-10-24|2|1|Иван Петров|test@example.com",
    );
  });

  it("rejects canonical payload when separator is present", () => {
    expect(
      buildCanonicalFingerprintPayload({
        ...fingerprintFields,
        normalizedFullName: "Иван|Петров",
      }),
    ).toBeNull();

    expect(
      buildCanonicalFingerprintPayload({
        ...fingerprintFields,
        lowercasedEmail: "test|@example.com",
      }),
    ).toBeNull();

    expect(
      buildCanonicalFingerprintPayload({
        ...fingerprintFields,
        sortedObjectIds: ["cottage,1"],
      }),
    ).toBeNull();
  });

  it("computes deterministic HMAC fingerprint without storing PII", () => {
    const payload = buildCanonicalFingerprintPayload(fingerprintFields);

    if (typeof payload !== "string") {
      throw new Error("Expected canonical payload");
    }

    const fingerprint = computeDuplicateFingerprint(payload, "test-secret");
    const otherFingerprint = computeDuplicateFingerprint(payload, "other-secret");

    expect(fingerprint).toMatch(/^[a-f0-9]{64}$/);
    expect(otherFingerprint).toMatch(/^[a-f0-9]{64}$/);
    expect(fingerprint).not.toBe(otherFingerprint);
    expect(fingerprint).not.toContain("Иван");
    expect(fingerprint).not.toContain("test@example.com");
  });

  it("creates duplicate fingerprint helper", () => {
    const fingerprint = createDuplicateFingerprint(fingerprintFields, "test-secret");

    if (typeof fingerprint !== "string") {
      throw new Error("Expected fingerprint");
    }

    const db = createTestDatabase();

    const acquired = acquireAntispamLocks({
      db,
      idempotencyKey: "key-1",
      fingerprint,
      now: 1000,
      ttlConfig: ttl,
    });

    expect(acquired.ok).toBe(true);

    const row = db.prepare("SELECT fingerprint FROM duplicates").get() as {
      fingerprint: string;
    };

    expect(row.fingerprint).toBe(fingerprint);
    expect(row.fingerprint).not.toContain("Иван");
    expect(row.fingerprint).not.toContain("test@example.com");
  });

  it("blocks fresh pending idempotency key", () => {
    const db = createTestDatabase();

    const first = acquireAntispamLocks({
      db,
      idempotencyKey: "key-1",
      fingerprint: "fp-1",
      now: 1000,
      ttlConfig: ttl,
    });

    expect(first).toEqual({
      ok: true,
      state: "acquired",
      acquiredAt: 1000,
    });

    const second = acquireAntispamLocks({
      db,
      idempotencyKey: "key-1",
      fingerprint: "fp-1",
      now: 1050,
      ttlConfig: ttl,
    });

    expect(second).toEqual({
      ok: false,
      reason: "idempotency_pending",
    });
  });

  it("replays successful idempotency response", () => {
    const db = createTestDatabase();

    acquireAntispamLocks({
      db,
      idempotencyKey: "key-1",
      fingerprint: "fp-1",
      now: 1000,
      ttlConfig: ttl,
    });

    markAntispamSuccess({
      db,
      idempotencyKey: "key-1",
      fingerprint: "fp-1",
      bookingId: "ZG-TEST-1",
      responseJson: '{"ok":true,"bookingId":"ZG-TEST-1"}',
      now: 1060,
      ttlConfig: ttl,
    });

    const replay = acquireAntispamLocks({
      db,
      idempotencyKey: "key-1",
      fingerprint: "fp-1",
      now: 1070,
      ttlConfig: ttl,
    });

    expect(replay).toEqual({
      ok: true,
      state: "replayed",
      bookingId: "ZG-TEST-1",
      responseJson: '{"ok":true,"bookingId":"ZG-TEST-1"}',
    });
  });

  it("updates success TTLs after marking success", () => {
    const db = createTestDatabase();

    acquireAntispamLocks({
      db,
      idempotencyKey: "key-1",
      fingerprint: "fp-1",
      now: 1000,
      ttlConfig: ttl,
    });

    markAntispamSuccess({
      db,
      idempotencyKey: "key-1",
      fingerprint: "fp-1",
      bookingId: "ZG-TEST-1",
      responseJson: "{}",
      now: 1060,
      ttlConfig: ttl,
    });

    const idempotencyRow = db
      .prepare("SELECT expires_at FROM idempotency WHERE idempotency_key = ?")
      .get("key-1") as { expires_at: number };

    const duplicateRow = db
      .prepare("SELECT expires_at FROM duplicates WHERE fingerprint = ?")
      .get("fp-1") as { expires_at: number };

    expect(idempotencyRow.expires_at).toBe(2060);
    expect(duplicateRow.expires_at).toBe(1360);
  });

  it("blocks different idempotency key with same successful fingerprint", () => {
    const db = createTestDatabase();

    acquireAntispamLocks({
      db,
      idempotencyKey: "key-1",
      fingerprint: "fp-1",
      now: 1000,
      ttlConfig: ttl,
    });

    markAntispamSuccess({
      db,
      idempotencyKey: "key-1",
      fingerprint: "fp-1",
      bookingId: "ZG-TEST-1",
      responseJson: "{}",
      now: 1060,
      ttlConfig: ttl,
    });

    const duplicate = acquireAntispamLocks({
      db,
      idempotencyKey: "key-2",
      fingerprint: "fp-1",
      now: 1080,
      ttlConfig: ttl,
    });

    expect(duplicate).toEqual({
      ok: false,
      reason: "duplicate_success",
    });
  });

  it("allows different idempotency key after duplicate success TTL expires", () => {
    const db = createTestDatabase();

    acquireAntispamLocks({
      db,
      idempotencyKey: "key-1",
      fingerprint: "fp-1",
      now: 1000,
      ttlConfig: ttl,
    });

    markAntispamSuccess({
      db,
      idempotencyKey: "key-1",
      fingerprint: "fp-1",
      bookingId: "ZG-TEST-1",
      responseJson: "{}",
      now: 1060,
      ttlConfig: ttl,
    });

    const blocked = acquireAntispamLocks({
      db,
      idempotencyKey: "key-2",
      fingerprint: "fp-1",
      now: 1359,
      ttlConfig: ttl,
    });

    expect(blocked).toEqual({
      ok: false,
      reason: "duplicate_success",
    });

    const allowed = acquireAntispamLocks({
      db,
      idempotencyKey: "key-2",
      fingerprint: "fp-1",
      now: 1361,
      ttlConfig: ttl,
    });

    expect(allowed).toEqual({
      ok: true,
      state: "acquired",
      acquiredAt: 1361,
    });
  });

  it("keeps idempotency success replay available after duplicate success expires", () => {
    const db = createTestDatabase();

    acquireAntispamLocks({
      db,
      idempotencyKey: "key-1",
      fingerprint: "fp-1",
      now: 1000,
      ttlConfig: ttl,
    });

    markAntispamSuccess({
      db,
      idempotencyKey: "key-1",
      fingerprint: "fp-1",
      bookingId: "ZG-TEST-1",
      responseJson: '{"ok":true}',
      now: 1060,
      ttlConfig: ttl,
    });

    const replay = acquireAntispamLocks({
      db,
      idempotencyKey: "key-1",
      fingerprint: "fp-1",
      now: 1361,
      ttlConfig: ttl,
    });

    expect(replay).toEqual({
      ok: true,
      state: "replayed",
      bookingId: "ZG-TEST-1",
      responseJson: '{"ok":true}',
    });
  });

  it("blocks different idempotency key with same pending fingerprint", () => {
    const db = createTestDatabase();

    acquireAntispamLocks({
      db,
      idempotencyKey: "key-1",
      fingerprint: "fp-1",
      now: 1000,
      ttlConfig: ttl,
    });

    const duplicate = acquireAntispamLocks({
      db,
      idempotencyKey: "key-2",
      fingerprint: "fp-1",
      now: 1050,
      ttlConfig: ttl,
    });

    expect(duplicate).toEqual({
      ok: false,
      reason: "duplicate_pending",
    });
  });

  it("allows different idempotency key after duplicate pending TTL expires", () => {
    const db = createTestDatabase();

    acquireAntispamLocks({
      db,
      idempotencyKey: "key-1",
      fingerprint: "fp-1",
      now: 1000,
      ttlConfig: ttl,
    });

    const blocked = acquireAntispamLocks({
      db,
      idempotencyKey: "key-2",
      fingerprint: "fp-1",
      now: 1119,
      ttlConfig: ttl,
    });

    expect(blocked).toEqual({
      ok: false,
      reason: "duplicate_pending",
    });

    const allowed = acquireAntispamLocks({
      db,
      idempotencyKey: "key-2",
      fingerprint: "fp-1",
      now: 1120,
      ttlConfig: ttl,
    });

    expect(allowed).toEqual({
      ok: true,
      state: "acquired",
      acquiredAt: 1120,
    });
  });

  it("re-acquires stale pending idempotency key after pending stale TTL", () => {
    const db = createTestDatabase();

    acquireAntispamLocks({
      db,
      idempotencyKey: "key-1",
      fingerprint: "fp-1",
      now: 1000,
      ttlConfig: ttl,
    });

    const reacquired = acquireAntispamLocks({
      db,
      idempotencyKey: "key-1",
      fingerprint: "fp-1",
      now: 1130,
      ttlConfig: ttl,
    });

    expect(reacquired).toEqual({
      ok: true,
      state: "acquired",
      acquiredAt: 1130,
    });
  });

  it("removes pending locks on error cleanup", () => {
    const db = createTestDatabase();

    const acquired = acquireAntispamLocks({
      db,
      idempotencyKey: "key-1",
      fingerprint: "fp-1",
      now: 1000,
      ttlConfig: ttl,
    });

    if (!acquired.ok || acquired.state !== "acquired") {
      throw new Error("Expected acquired locks");
    }

    releaseAntispamPending({
      db,
      idempotencyKey: "key-1",
      fingerprint: "fp-1",
      acquiredAt: acquired.acquiredAt,
    });

    expect(countIdempotency(db)).toBe(0);
    expect(countDuplicates(db)).toBe(0);
  });

  it("error cleanup removes only current pending lock", () => {
    const db = createTestDatabase();

    const first = acquireAntispamLocks({
      db,
      idempotencyKey: "key-1",
      fingerprint: "fp-1",
      now: 1000,
      ttlConfig: ttl,
    });

    const second = acquireAntispamLocks({
      db,
      idempotencyKey: "key-2",
      fingerprint: "fp-2",
      now: 1001,
      ttlConfig: ttl,
    });

    if (!first.ok || first.state !== "acquired") {
      throw new Error("Expected first acquired locks");
    }

    if (!second.ok || second.state !== "acquired") {
      throw new Error("Expected second acquired locks");
    }

    releaseAntispamPending({
      db,
      idempotencyKey: "key-1",
      fingerprint: "fp-1",
      acquiredAt: first.acquiredAt,
    });

    expect(countIdempotency(db)).toBe(1);
    expect(countDuplicates(db)).toBe(1);

    releaseAntispamPending({
      db,
      idempotencyKey: "key-2",
      fingerprint: "fp-2",
      acquiredAt: second.acquiredAt + 1,
    });

    expect(countIdempotency(db)).toBe(1);
    expect(countDuplicates(db)).toBe(1);

    releaseAntispamPending({
      db,
      idempotencyKey: "key-2",
      fingerprint: "fp-2",
      acquiredAt: second.acquiredAt,
    });

    expect(countIdempotency(db)).toBe(0);
    expect(countDuplicates(db)).toBe(0);
  });

  it("rolls back failed immediate transaction without leaving pending row", () => {
    const db = createTestDatabase();

    expect(() => {
      runInImmediateTransaction(db, () => {
        db.prepare(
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
        ).run("key-rollback", "pending", "{}", 1000, 2000);

        throw new Error("boom");
      });
    }).toThrow("boom");

    expect(countIdempotency(db)).toBe(0);

    const afterRollback = acquireAntispamLocks({
      db,
      idempotencyKey: "key-after-rollback",
      fingerprint: "fp-after-rollback",
      now: 3000,
      ttlConfig: ttl,
    });

    expect(afterRollback).toEqual({
      ok: true,
      state: "acquired",
      acquiredAt: 3000,
    });
  });

  it("cleans up expired rows", () => {
    const db = createTestDatabase();

    db.prepare(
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
    ).run("expired-key", "pending", "{}", 1000, 1100);

    db.prepare(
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
    ).run("expired-fp", "pending", "{}", 1000, 1100);

    cleanupExpiredAntispam(db, 1099);

    expect(countIdempotency(db)).toBe(1);
    expect(countDuplicates(db)).toBe(1);

    cleanupExpiredAntispam(db, 1101);

    expect(countIdempotency(db)).toBe(0);
    expect(countDuplicates(db)).toBe(0);
  });

  it("allows repeated submission after crash-like pending expiry", () => {
    const db = createTestDatabase();

    const first = acquireAntispamLocks({
      db,
      idempotencyKey: "key-1",
      fingerprint: "fp-1",
      now: 1000,
      ttlConfig: ttl,
    });

    expect(first).toEqual({
      ok: true,
      state: "acquired",
      acquiredAt: 1000,
    });

    const blockedBeforeExpiry = acquireAntispamLocks({
      db,
      idempotencyKey: "key-2",
      fingerprint: "fp-1",
      now: 1119,
      ttlConfig: ttl,
    });

    expect(blockedBeforeExpiry).toEqual({
      ok: false,
      reason: "duplicate_pending",
    });

    const allowedAfterExpiry = acquireAntispamLocks({
      db,
      idempotencyKey: "key-2",
      fingerprint: "fp-1",
      now: 1130,
      ttlConfig: ttl,
    });

    expect(allowedAfterExpiry).toEqual({
      ok: true,
      state: "acquired",
      acquiredAt: 1130,
    });
  });
});
