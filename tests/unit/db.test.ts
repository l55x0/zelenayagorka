import fs from "node:fs";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { createDatabase, type SqliteDatabase } from "@/lib/db";

const openedDatabases: SqliteDatabase[] = [];
const temporaryDirectories: string[] = [];

function trackDatabase(db: SqliteDatabase): SqliteDatabase {
  openedDatabases.push(db);
  return db;
}

async function createTempDir(): Promise<string> {
  const dir = await mkdtemp(path.join(os.tmpdir(), "zg-db-"));
  temporaryDirectories.push(dir);
  return dir;
}

afterEach(async () => {
  const databases = openedDatabases.splice(0).reverse();

  for (const db of databases) {
    try {
      db.close();
    } catch {
      /* Ignore close failures during test cleanup. */
    }
  }

  const directories = temporaryDirectories.splice(0).reverse();

  for (const dir of directories) {
    await rm(dir, { recursive: true, force: true });
  }
});

describe("db", () => {
  it("creates parent directories and database file", async () => {
    const dir = await createTempDir();
    const dbPath = path.join(dir, "nested", "antispam.db");

    trackDatabase(createDatabase(dbPath));

    expect(fs.existsSync(path.dirname(dbPath))).toBe(true);
    expect(fs.existsSync(dbPath)).toBe(true);
  });

  it("enables WAL for file-backed database", async () => {
    const dir = await createTempDir();
    const db = trackDatabase(createDatabase(path.join(dir, "wal.db")));

    const journalMode = db.pragma("journal_mode", { simple: true });

    expect(journalMode).toBe("wal");
  });

  it("supports basic read and write", () => {
    const db = trackDatabase(createDatabase(":memory:"));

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
    ).run("key-1", "pending", "{}", 1000, 2000);

    const row = db
      .prepare(
        "SELECT idempotency_key, status, expires_at FROM idempotency WHERE idempotency_key = ?",
      )
      .get("key-1") as
      | {
          idempotency_key: string;
          status: string;
          expires_at: number;
        }
      | undefined;

    expect(row).toEqual({
      idempotency_key: "key-1",
      status: "pending",
      expires_at: 2000,
    });
  });

  it("creates duplicates table schema", () => {
    const db = trackDatabase(createDatabase(":memory:"));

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
    ).run("fp-1", "pending", "{}", 1000, 2000);

    const row = db
      .prepare("SELECT fingerprint, status FROM duplicates WHERE fingerprint = ?")
      .get("fp-1") as
      | {
          fingerprint: string;
          status: string;
        }
      | undefined;

    expect(row).toEqual({
      fingerprint: "fp-1",
      status: "pending",
    });
  });
});
