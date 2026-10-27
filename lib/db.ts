import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import { config } from "@/lib/config";

export type SqliteDatabase = InstanceType<typeof Database>;

const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS idempotency (
  idempotency_key TEXT PRIMARY KEY,
  status TEXT NOT NULL CHECK (status IN ('pending', 'success')),
  booking_id TEXT,
  response_json TEXT NOT NULL DEFAULT '{}',
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS duplicates (
  fingerprint TEXT PRIMARY KEY,
  status TEXT NOT NULL CHECK (status IN ('pending', 'success')),
  booking_id TEXT,
  response_json TEXT NOT NULL DEFAULT '{}',
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_idempotency_expires_at ON idempotency(expires_at);
CREATE INDEX IF NOT EXISTS idx_duplicates_expires_at ON duplicates(expires_at);
`;

export function createDatabase(databasePath: string): SqliteDatabase {
  if (databasePath !== ":memory:") {
    const absolutePath = path.resolve(databasePath);
    fs.mkdirSync(path.dirname(absolutePath), { recursive: true });
  }

  const db = new Database(databasePath);

  db.pragma("journal_mode = WAL");
  db.pragma("busy_timeout = 5000");
  db.pragma("foreign_keys = ON");

  db.exec(SCHEMA_SQL);

  return db;
}

let singleton: SqliteDatabase | null = null;

export function getDatabase(): SqliteDatabase {
  if (!singleton) {
    singleton = createDatabase(config.antispamDbPath);
  }

  return singleton;
}

export function closeDatabase(): void {
  if (singleton) {
    singleton.close();
    singleton = null;
  }
}
