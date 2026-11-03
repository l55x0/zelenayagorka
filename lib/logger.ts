import { normalizeRussianPhone } from "@/lib/phone";

const MASKED_PHONE_PATTERN = /^\+7 \d{3} \*\*\*-\*\*-\d{2}$/;
const BOOKING_ID_PATTERN = /^ZG-[A-Z0-9-]{1,64}$/;
const ERROR_CODE_PATTERN = /^[a-z0-9_]{1,64}$/;
const REASON_PATTERN = /^[a-z0-9_.:-]{1,80}$/;
const EVENT_PATTERN = /^[a-z0-9][a-z0-9_.:-]{0,99}$/;

export type SafeLogContext = {
  bookingId?: string;
  errorCode?: string;
  statusCode?: number;
  durationMs?: number;
  phoneMasked?: string;
  reason?: string;
  hasHoneypot?: boolean;
};

export function maskPhoneForLog(phone: string): string {
  const normalized = normalizeRussianPhone(phone);

  if (!normalized) {
    return "[phone redacted]";
  }

  const national = normalized.slice(2);

  return `+7 ${national.slice(0, 3)} ***-**- ${national.slice(-2)}`.replace(" -", "-");
}

function sanitizeEvent(event: string): string {
  return EVENT_PATTERN.test(event) ? event : "[event redacted]";
}

function sanitizeContext(context: unknown): Record<string, string | number | boolean> {
  if (!context || typeof context !== "object" || Array.isArray(context)) {
    return {};
  }

  const input = context as Record<string, unknown>;
  const output: Record<string, string | number | boolean> = {};

  if (typeof input.bookingId === "string" && BOOKING_ID_PATTERN.test(input.bookingId)) {
    output.bookingId = input.bookingId;
  }

  if (typeof input.errorCode === "string" && ERROR_CODE_PATTERN.test(input.errorCode)) {
    output.errorCode = input.errorCode;
  }

  if (
    typeof input.statusCode === "number" &&
    Number.isInteger(input.statusCode) &&
    input.statusCode >= 100 &&
    input.statusCode <= 599
  ) {
    output.statusCode = input.statusCode;
  }

  if (
    typeof input.durationMs === "number" &&
    Number.isFinite(input.durationMs) &&
    input.durationMs >= 0
  ) {
    output.durationMs = Math.round(input.durationMs);
  }

  if (typeof input.phoneMasked === "string") {
    output.phoneMasked = MASKED_PHONE_PATTERN.test(input.phoneMasked)
      ? input.phoneMasked
      : maskPhoneForLog(input.phoneMasked);
  }

  if (typeof input.reason === "string" && REASON_PATTERN.test(input.reason)) {
    output.reason = input.reason;
  }

  if (typeof input.hasHoneypot === "boolean") {
    output.hasHoneypot = input.hasHoneypot;
  }

  return output;
}

function formatLogEntry(level: "warn" | "error", event: string, context?: SafeLogContext): string {
  return JSON.stringify({
    level,
    event: sanitizeEvent(event),
    ...sanitizeContext(context),
  });
}

export const logger = {
  warn(event: string, context?: SafeLogContext): void {
    console.warn(formatLogEntry("warn", event, context));
  },

  error(event: string, context?: SafeLogContext): void {
    console.error(formatLogEntry("error", event, context));
  },
};
