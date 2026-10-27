const RUSSIAN_NATIONAL_PATTERN = /^[3489]\d{9}$/;
const RUSSIAN_NORMALIZED_PATTERN = /^\+7[3489]\d{9}$/;

function buildNormalizedPhone(nationalNumber: string): string | null {
  if (!RUSSIAN_NATIONAL_PATTERN.test(nationalNumber)) {
    return null;
  }

  return `+7${nationalNumber}`;
}

export function normalizeRussianPhone(input: string): string | null {
  const digits = input.replace(/\D/g, "");

  if (digits.length === 11 && (digits.startsWith("7") || digits.startsWith("8"))) {
    return buildNormalizedPhone(digits.slice(1));
  }

  if (digits.length === 10) {
    return buildNormalizedPhone(digits);
  }

  return null;
}

export function isValidRussianPhone(value: string): boolean {
  return RUSSIAN_NORMALIZED_PATTERN.test(value);
}
