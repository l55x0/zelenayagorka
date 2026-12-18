import { mkdirSync } from "node:fs";
import path from "node:path";
import { defineConfig, devices } from "@playwright/test";

const baseURL = "http://127.0.0.1:3100";
const isolatedNextDistDir = ".next-playwright";
const testDataDirectory = path.join(process.cwd(), ".playwright-e2e");
const antispamDatabasePath = path.join(testDataDirectory, `antispam-${process.pid}.sqlite`);
mkdirSync(testDataDirectory, { recursive: true });
const e2eEnv = {
  ZG_E2E_DIST_DIR: isolatedNextDistDir,
  NEXT_PUBLIC_SITE_URL: baseURL,
  SMTP_HOST: "smtp.e2e.invalid",
  SMTP_USER: "e2e@example.invalid",
  SMTP_PASS: "",
  MAIL_FROM: "E2E <e2e@example.invalid>",
  MAIL_TO: "manager@example.invalid",
  ANTISPAM_DB_PATH: antispamDatabasePath,
  DUPLICATE_SECRET: "playwright-only-duplicate-secret",
  EMAIL_DRY_RUN: "true",
  BOOKING_FORM_ENABLED: "true",
};

Object.assign(process.env, e2eEnv);

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "list",
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    command: "yarn dev --port 3100",
    url: baseURL,
    env: e2eEnv,
    reuseExistingServer: false,
    timeout: 120000,
  },
});
