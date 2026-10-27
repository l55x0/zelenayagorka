import { getTodayYekaterinburg } from "@/lib/dates";

export const HONEYPOT_BOOKING_ID = "ZG-REJECTED";

const BOOKING_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const BOOKING_SUFFIX_LENGTH = 6;

type WebCrypto = {
  randomUUID(): string;
  getRandomValues<T extends ArrayBufferView>(array: T): T;
};

function getCrypto(): WebCrypto {
  const candidate = (globalThis as { crypto?: WebCrypto }).crypto;

  if (
    !candidate ||
    typeof candidate.randomUUID !== "function" ||
    typeof candidate.getRandomValues !== "function"
  ) {
    throw new Error("Web Crypto API is unavailable");
  }

  return candidate;
}

export function generateUuid(): string {
  return getCrypto().randomUUID();
}

export function isValidUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-9][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

function randomBookingSuffix(): string {
  const crypto = getCrypto();
  const bytes = new Uint8Array(BOOKING_SUFFIX_LENGTH * 2);
  const chars: string[] = [];

  while (chars.length < BOOKING_SUFFIX_LENGTH) {
    crypto.getRandomValues(bytes);

    for (const byte of bytes) {
      if (chars.length >= BOOKING_SUFFIX_LENGTH) {
        break;
      }

      if (byte < 252) {
        chars.push(BOOKING_ALPHABET[byte % BOOKING_ALPHABET.length]);
      }
    }
  }

  return chars.join("");
}

export function generateBookingId(now: Date = new Date()): string {
  const datePart = getTodayYekaterinburg(now).replaceAll("-", "").slice(2);

  return `ZG-${datePart}-${randomBookingSuffix()}`;
}
