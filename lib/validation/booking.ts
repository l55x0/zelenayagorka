import { z } from "zod";
import { normalizeRussianPhone } from "@/lib/phone";
import { getNights, isCheckInAllowed, parseDateISO } from "@/lib/dates";
import { cottageIds } from "@/lib/data/cottages";
import { additionalServicesId } from "@/lib/data/services";
import { isValidUuid } from "@/lib/uuid";
import type { ValidationFieldError } from "@/types";

const KNOWN_OBJECT_IDS = new Set<string>([...cottageIds, additionalServicesId]);
const MAX_OBJECT_IDS = KNOWN_OBJECT_IDS.size;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const bookingSchema = z
  .object({
    fullName: z.string().min(2).max(100),
    objectIds: z.array(z.string()).min(1).max(MAX_OBJECT_IDS),
    checkIn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    checkOut: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    guests: z.number().int().min(1).max(100),
    phone: z.string().min(1).max(30),
    email: z.string().min(1).max(254),
    comment: z.string().max(1000),
    birthday: z.boolean(),
    consent: z.literal(true),
    website: z.string(),
    idempotencyKey: z.string(),
  })
  .strict();

export type BookingSchemaInput = z.infer<typeof bookingSchema>;

export type ValidatedBookingRequest = {
  fullName: string;
  objectIds: string[];
  checkIn: string;
  checkOut: string;
  guests: number;
  phone: string;
  email: string;
  comment: string;
  birthday: boolean;
  consent: true;
  website: string;
  idempotencyKey: string;
};

export type BookingValidationResult =
  { ok: true; data: ValidatedBookingRequest } | { ok: false; fields: ValidationFieldError };

export type ValidateOptions = {
  now?: Date;
};

function normalizeFullName(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}

function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

function isControlCharCode(code: number): boolean {
  return (
    (code >= 0x00 && code <= 0x08) ||
    code === 0x0b ||
    code === 0x0c ||
    (code >= 0x0e && code <= 0x1f) ||
    code === 0x7f
  );
}

function stripControlChars(value: string): string {
  let result = "";

  for (const char of value) {
    const code = char.codePointAt(0);

    if (code !== undefined && !isControlCharCode(code)) {
      result += char;
    }
  }

  return result;
}

export function isHoneypotFilled(website: string): boolean {
  return website.trim().length > 0;
}

export function validateBookingRequest(
  input: unknown,
  options: ValidateOptions = {},
): BookingValidationResult {
  const now = options.now ?? new Date();
  const parsed = bookingSchema.safeParse(input);

  if (!parsed.success) {
    const fields: ValidationFieldError = {};

    for (const issue of parsed.error.issues) {
      const key = issue.path[0];

      if (typeof key === "string" && !(key in fields)) {
        fields[key as keyof ValidationFieldError] = issue.message;
      }
    }

    if (Object.keys(fields).length === 0) {
      fields.root = "Некорректный формат запроса.";
    }

    return { ok: false, fields };
  }

  const raw = parsed.data;
  const fields: ValidationFieldError = {};

  const fullName = normalizeFullName(raw.fullName);

  if (fullName.length < 2) {
    fields.fullName = "ФИО должно содержать минимум 2 символа.";
  } else if (fullName.length > 100) {
    fields.fullName = "ФИО не должно превышать 100 символов.";
  }

  const email = normalizeEmail(raw.email);

  if (!EMAIL_RE.test(email)) {
    fields.email = "Укажите корректный email.";
  }

  const phone = normalizeRussianPhone(raw.phone);

  if (!phone) {
    fields.phone = "Укажите корректный российский номер телефона.";
  }

  const uniqueObjectIds = Array.from(new Set(raw.objectIds));

  if (uniqueObjectIds.length !== raw.objectIds.length) {
    fields.objectIds = "Дубликаты объектов недопустимы.";
  }

  const unknownIds = uniqueObjectIds.filter((id) => !KNOWN_OBJECT_IDS.has(id));

  if (unknownIds.length > 0) {
    fields.objectIds = `Неизвестный объект: ${unknownIds[0]}.`;
  }

  const sortedObjectIds = [...uniqueObjectIds].sort();

  const checkInDate = parseDateISO(raw.checkIn);
  const checkOutDate = parseDateISO(raw.checkOut);

  if (!checkInDate) {
    fields.checkIn = "Укажите корректную дату заезда в формате ГГГГ-ММ-ДД.";
  }

  if (!checkOutDate) {
    fields.checkOut = "Укажите корректную дату выезда в формате ГГГГ-ММ-ДД.";
  }

  if (checkInDate && checkOutDate) {
    const nights = getNights(raw.checkIn, raw.checkOut);

    if (nights === null) {
      fields.checkOut = "Дата выезда должна быть позже даты заезда.";
    } else if (nights > 365) {
      fields.checkOut = "Максимальный срок — 365 ночей.";
    }
  }

  if (checkInDate && !fields.checkIn) {
    if (!isCheckInAllowed(raw.checkIn, now)) {
      fields.checkIn = "Дата заезда не может быть раньше завтрашнего дня.";
    }
  }

  const comment = stripControlChars(raw.comment.trim());

  if (comment.length > 1000) {
    fields.comment = "Комментарий не должен превышать 1000 символов.";
  }

  if (!isValidUuid(raw.idempotencyKey)) {
    fields.idempotencyKey = "Некорректный ключ идемпотентности.";
  }

  if (Object.keys(fields).length > 0) {
    return { ok: false, fields };
  }

  return {
    ok: true,
    data: {
      fullName,
      objectIds: sortedObjectIds,
      checkIn: raw.checkIn,
      checkOut: raw.checkOut,
      guests: raw.guests,
      phone: phone as string,
      email,
      comment,
      birthday: raw.birthday,
      consent: true,
      website: raw.website,
      idempotencyKey: raw.idempotencyKey,
    },
  };
}
