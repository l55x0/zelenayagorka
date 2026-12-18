const TRUTHY_VALUES = new Set(["1", "true", "yes", "on"]);
const FALSY_VALUES = new Set(["0", "false", "no", "off"]);

function readEnv(name: string): string | undefined {
  const value = process.env[name];

  if (value === undefined) {
    return undefined;
  }

  const trimmed = value.trim();

  return trimmed.length > 0 ? trimmed : undefined;
}

function parseIntegerEnv(
  name: string,
  fallback: number,
  bounds: { min?: number; max?: number } = {},
): number {
  const raw = readEnv(name);

  if (raw === undefined) {
    return fallback;
  }

  const value = Number(raw);

  if (!Number.isSafeInteger(value)) {
    throw new Error(`Invalid integer environment variable: ${name}`);
  }

  if (bounds.min !== undefined && value < bounds.min) {
    throw new Error(`Environment variable ${name} must be >= ${bounds.min}`);
  }

  if (bounds.max !== undefined && value > bounds.max) {
    throw new Error(`Environment variable ${name} must be <= ${bounds.max}`);
  }

  return value;
}

function parseBooleanEnv(name: string, fallback: boolean): boolean {
  const raw = readEnv(name);

  if (raw === undefined) {
    return fallback;
  }

  const value = raw.toLowerCase();

  if (TRUTHY_VALUES.has(value)) {
    return true;
  }

  if (FALSY_VALUES.has(value)) {
    return false;
  }

  throw new Error(`Invalid boolean environment variable: ${name}`);
}

export type ConfigContractValues = {
  smtpTotalTimeoutMs: number;
  pendingStaleMs: number;
  duplicatePendingTtlMs: number;
  duplicateTtlMs: number;
  idempotencyTtlMs: number;
};

export function validateConfigContracts(values: ConfigContractValues): string[] {
  const errors: string[] = [];

  if (values.smtpTotalTimeoutMs >= values.pendingStaleMs) {
    errors.push("SMTP_TOTAL_TIMEOUT_MS must be less than PENDING_STALE_MS");
  }

  if (values.duplicatePendingTtlMs > values.pendingStaleMs) {
    errors.push("DUPLICATE_PENDING_TTL_MS must be less than or equal to PENDING_STALE_MS");
  }

  if (values.duplicateTtlMs <= values.duplicatePendingTtlMs) {
    errors.push("DUPLICATE_TTL_MS must be greater than DUPLICATE_PENDING_TTL_MS");
  }

  if (values.idempotencyTtlMs <= values.pendingStaleMs) {
    errors.push("IDEMPOTENCY_TTL_MS must be greater than PENDING_STALE_MS");
  }

  return errors;
}

const smtpConnectionTimeoutMs = parseIntegerEnv("SMTP_CONNECTION_TIMEOUT_MS", 10000, {
  min: 1,
});

const smtpGreetingTimeoutMs = parseIntegerEnv("SMTP_GREETING_TIMEOUT_MS", 10000, {
  min: 1,
});

const smtpSocketTimeoutMs = parseIntegerEnv("SMTP_SOCKET_TIMEOUT_MS", 30000, {
  min: 1,
});

const smtpTotalTimeoutMs = parseIntegerEnv("SMTP_TOTAL_TIMEOUT_MS", 75000, {
  min: 1,
});

const pendingStaleMs = parseIntegerEnv("PENDING_STALE_MS", 120000, {
  min: 1,
});

const duplicatePendingTtlMs = parseIntegerEnv("DUPLICATE_PENDING_TTL_MS", 120000, {
  min: 1,
});

const duplicateTtlMs = parseIntegerEnv("DUPLICATE_TTL_MS", 1800000, {
  min: 1,
});

const idempotencyTtlMs = parseIntegerEnv("IDEMPOTENCY_TTL_MS", 86400000, {
  min: 1,
});

const contractValues: ConfigContractValues = {
  smtpTotalTimeoutMs,
  pendingStaleMs,
  duplicatePendingTtlMs,
  duplicateTtlMs,
  idempotencyTtlMs,
};

const contractErrors = validateConfigContracts(contractValues);

if (contractErrors.length > 0) {
  throw new Error(`Invalid configuration contracts: ${contractErrors.join("; ")}`);
}

export const config = {
  siteUrl: readEnv("NEXT_PUBLIC_SITE_URL") ?? "http://localhost:3000",
  isProduction: readEnv("NODE_ENV") === "production",
  bookingFormEnabled: parseBooleanEnv("BOOKING_FORM_ENABLED", true),
  consentVersion: "2026-10-21-v1",
  emailDryRun: parseBooleanEnv("EMAIL_DRY_RUN", true),
  antispamDbPath: readEnv("ANTISPAM_DB_PATH") ?? "./data/zg-antispam.db",
  duplicateSecret: readEnv("DUPLICATE_SECRET") ?? "",
  smtp: {
    host: readEnv("SMTP_HOST") ?? "",
    port: parseIntegerEnv("SMTP_PORT", 465, {
      min: 1,
      max: 65535,
    }),
    secure: parseBooleanEnv("SMTP_SECURE", true),
    user: readEnv("SMTP_USER") ?? "",
    pass: readEnv("SMTP_PASS") ?? "",
    from: readEnv("MAIL_FROM") ?? "",
    to: readEnv("MAIL_TO") ?? "",
  },
  timeouts: {
    connectionMs: smtpConnectionTimeoutMs,
    greetingMs: smtpGreetingTimeoutMs,
    socketMs: smtpSocketTimeoutMs,
    totalMs: smtpTotalTimeoutMs,
  },
  ttl: {
    pendingStaleMs,
    duplicatePendingTtlMs,
    duplicateTtlMs,
    idempotencyTtlMs,
  },
} as const;

export function assertBookingRuntimeConfig(): void {
  const missing: string[] = [];

  try {
    new URL(config.siteUrl);
  } catch {
    missing.push("NEXT_PUBLIC_SITE_URL");
  }

  if (!config.smtp.host) {
    missing.push("SMTP_HOST");
  }

  if (!config.smtp.user) {
    missing.push("SMTP_USER");
  }

  if (!config.emailDryRun && !config.smtp.pass) {
    missing.push("SMTP_PASS");
  }

  if (!config.smtp.from) {
    missing.push("MAIL_FROM");
  }

  if (!config.smtp.to) {
    missing.push("MAIL_TO");
  }

  if (!config.duplicateSecret) {
    missing.push("DUPLICATE_SECRET");
  }

  if (config.isProduction && config.emailDryRun) {
    missing.push("EMAIL_DRY_RUN must be false in production");
  }

  if (missing.length > 0) {
    throw new Error(`Missing or invalid booking runtime configuration: ${missing.join(", ")}`);
  }
}
