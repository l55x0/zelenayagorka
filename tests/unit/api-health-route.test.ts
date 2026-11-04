import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const TEST_ENV = {
  NODE_ENV: "test",
  NEXT_PUBLIC_SITE_URL: "http://localhost:3000",
  SMTP_HOST: "smtp.test.local",
  SMTP_PORT: "465",
  SMTP_SECURE: "true",
  SMTP_USER: "smtp-user@test.local",
  SMTP_PASS: "",
  MAIL_FROM: "Зелёная Горка <smtp-user@test.local>",
  MAIL_TO: "manager@test.local",
  ANTISPAM_DB_PATH: ":memory:",
  DUPLICATE_SECRET: "test-duplicate-secret",
  EMAIL_DRY_RUN: "true",
};

function applyEnv(): void {
  for (const [key, value] of Object.entries(TEST_ENV)) {
    process.env[key] = value;
  }
}

describe("GET /api/health", () => {
  beforeEach(() => {
    vi.resetModules();
    applyEnv();
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.doUnmock("@/lib/db");
  });

  it("returns ok when database is available", async () => {
    const route = await import("@/app/api/health/route");
    const response = await route.GET();
    const json = (await response.json()) as { ok?: boolean };

    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
  });

  it("returns service unavailable when database is unavailable", async () => {
    vi.doMock("@/lib/db", async (importOriginal) => {
      const actual = await importOriginal<typeof import("@/lib/db")>();

      return {
        ...actual,
        getDatabase: () => {
          throw new Error("database unavailable");
        },
      };
    });

    const route = await import("@/app/api/health/route");
    const response = await route.GET();
    const json = (await response.json()) as { ok?: boolean };

    expect(response.status).toBe(503);
    expect(json.ok).toBe(false);
  });
});
