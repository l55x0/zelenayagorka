import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { assertBookingRuntimeConfig, config } from "@/lib/config";
import { getDatabase } from "@/lib/db";
import { sendBookingEmail } from "@/lib/email";
import { logger, maskPhoneForLog } from "@/lib/logger";
import { isApplicationJson, readJsonBody } from "@/lib/request-body";
import { verifyOrigin } from "@/lib/security";
import {
  acquireAntispamLocks,
  createDuplicateFingerprint,
  isHoneypotFilled,
  markAntispamSuccess,
  releaseAntispamPending,
} from "@/lib/spam";
import { generateBookingId, HONEYPOT_BOOKING_ID } from "@/lib/uuid";
import { validateBookingRequest } from "@/lib/validation/booking";
import type { BookingErrorCode, BookingSuccessResponse, ValidationFieldError } from "@/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SUCCESS_MESSAGE = "Заявка принята. Мы свяжемся с вами.";

function errorResponse(
  status: number,
  error: BookingErrorCode,
  fields?: ValidationFieldError,
  headers?: Record<string, string>,
): NextResponse {
  return NextResponse.json(
    {
      ok: false,
      error,
      ...(fields ? { fields } : {}),
    },
    {
      status,
      headers,
    },
  );
}

function methodNotAllowed(): NextResponse {
  return NextResponse.json(
    {
      ok: false,
      error: "method_not_allowed",
    },
    {
      status: 405,
      headers: {
        Allow: "POST",
      },
    },
  );
}

async function handleBooking(request: NextRequest): Promise<NextResponse> {
  const startedAt = Date.now();
  const elapsed = (): number => Date.now() - startedAt;

  if (request.method !== "POST") {
    return methodNotAllowed();
  }

  if (!config.bookingFormEnabled) {
    return errorResponse(503, "service_unavailable");
  }

  try {
    assertBookingRuntimeConfig();
  } catch {
    logger.error("booking_config_invalid", {
      errorCode: "internal_error",
      statusCode: 500,
      durationMs: elapsed(),
    });

    return errorResponse(500, "internal_error");
  }

  if (!isApplicationJson(request)) {
    logger.warn("booking_unsupported_media_type", {
      errorCode: "unsupported_media_type",
      statusCode: 415,
      durationMs: elapsed(),
    });

    return errorResponse(415, "unsupported_media_type");
  }

  if (!verifyOrigin(request)) {
    logger.warn("booking_origin_rejected", {
      errorCode: "forbidden",
      statusCode: 403,
      durationMs: elapsed(),
    });

    return errorResponse(403, "forbidden");
  }

  const bodyResult = await readJsonBody(request);

  if (!bodyResult.ok) {
    if (bodyResult.error === "unsupported_media_type") {
      logger.warn("booking_unsupported_media_type", {
        errorCode: "unsupported_media_type",
        statusCode: 415,
        durationMs: elapsed(),
      });

      return errorResponse(415, "unsupported_media_type");
    }

    if (bodyResult.error === "payload_too_large") {
      logger.warn("booking_payload_too_large", {
        errorCode: "payload_too_large",
        statusCode: 413,
        durationMs: elapsed(),
      });

      return errorResponse(413, "payload_too_large");
    }

    logger.warn("booking_invalid_json", {
      errorCode: "invalid_json",
      statusCode: 400,
      durationMs: elapsed(),
    });

    return errorResponse(400, "invalid_json");
  }

  const validation = validateBookingRequest(bodyResult.value);

  if (!validation.ok) {
    logger.warn("booking_validation_failed", {
      errorCode: "validation_error",
      statusCode: 400,
      durationMs: elapsed(),
    });

    return errorResponse(400, "validation_error", validation.fields);
  }

  const data = validation.data;

  if (isHoneypotFilled(data.website)) {
    logger.warn("booking_honeypot_rejected", {
      hasHoneypot: true,
      statusCode: 200,
      durationMs: elapsed(),
    });

    return NextResponse.json(
      {
        ok: true,
        bookingId: HONEYPOT_BOOKING_ID,
        message: SUCCESS_MESSAGE,
      },
      {
        status: 200,
      },
    );
  }

  const fingerprint = createDuplicateFingerprint(
    {
      normalizedPhone: data.phone,
      sortedObjectIds: data.objectIds,
      checkIn: data.checkIn,
      checkOut: data.checkOut,
      guests: data.guests,
      birthday: data.birthday,
      normalizedFullName: data.fullName,
      lowercasedEmail: data.email,
    },
    config.duplicateSecret,
  );

  if (!fingerprint) {
    logger.warn("booking_unsafe_fingerprint", {
      errorCode: "validation_error",
      statusCode: 400,
      durationMs: elapsed(),
      reason: "unsafe_separator",
    });

    return errorResponse(400, "validation_error", {
      root: "Некорректные символы в данных.",
    });
  }

  let db: ReturnType<typeof getDatabase>;

  try {
    db = getDatabase();
  } catch {
    logger.error("booking_db_unavailable", {
      errorCode: "internal_error",
      statusCode: 500,
      durationMs: elapsed(),
    });

    return errorResponse(500, "internal_error");
  }

  let lock: ReturnType<typeof acquireAntispamLocks>;

  try {
    lock = acquireAntispamLocks({
      db,
      idempotencyKey: data.idempotencyKey,
      fingerprint,
    });
  } catch {
    logger.error("booking_antispam_acquire_failed", {
      errorCode: "internal_error",
      statusCode: 500,
      durationMs: elapsed(),
    });

    return errorResponse(500, "internal_error");
  }

  if (!lock.ok) {
    const isPendingDuplicate = lock.reason === "duplicate_pending";
    const statusCode = isPendingDuplicate ? 429 : 409;
    const errorCode: BookingErrorCode = isPendingDuplicate
      ? "too_many_requests"
      : "duplicate_request";

    logger.warn("booking_antispam_blocked", {
      errorCode,
      statusCode,
      durationMs: elapsed(),
      reason: lock.reason,
    });

    return errorResponse(statusCode, errorCode);
  }

  if (lock.state === "replayed") {
    let replayResponse: BookingSuccessResponse;

    try {
      replayResponse = JSON.parse(lock.responseJson) as BookingSuccessResponse;
    } catch {
      replayResponse = {
        ok: true,
        bookingId: lock.bookingId || HONEYPOT_BOOKING_ID,
        message: SUCCESS_MESSAGE,
      };
    }

    if (!replayResponse.ok || typeof replayResponse.bookingId !== "string") {
      replayResponse = {
        ok: true,
        bookingId: lock.bookingId || HONEYPOT_BOOKING_ID,
        message: SUCCESS_MESSAGE,
      };
    }

    return NextResponse.json(replayResponse, {
      status: 200,
    });
  }

  const acquiredAt = lock.acquiredAt;

  try {
    const submittedAt = new Date();
    const bookingId = generateBookingId(submittedAt);

    const successResponse = {
      ok: true,
      bookingId,
      message: SUCCESS_MESSAGE,
    } satisfies BookingSuccessResponse;

    try {
      await sendBookingEmail({
        bookingId,
        fullName: data.fullName,
        phone: data.phone,
        email: data.email,
        objectIds: data.objectIds,
        checkIn: data.checkIn,
        checkOut: data.checkOut,
        guests: data.guests,
        birthday: data.birthday,
        comment: data.comment,
        consentVersion: config.consentVersion,
        submittedAt,
      });
    } catch {
      try {
        releaseAntispamPending({
          db,
          idempotencyKey: data.idempotencyKey,
          fingerprint,
          acquiredAt,
        });
      } catch {
        logger.error("booking_pending_release_failed", {
          bookingId,
          errorCode: "internal_error",
          statusCode: 500,
          durationMs: elapsed(),
          phoneMasked: maskPhoneForLog(data.phone),
        });
      }

      logger.error("booking_email_failed", {
        bookingId,
        errorCode: "email_send_failed",
        statusCode: 502,
        durationMs: elapsed(),
        phoneMasked: maskPhoneForLog(data.phone),
      });

      return errorResponse(502, "email_send_failed");
    }

    try {
      markAntispamSuccess({
        db,
        idempotencyKey: data.idempotencyKey,
        fingerprint,
        bookingId,
        responseJson: JSON.stringify(successResponse),
      });
    } catch {
      logger.error("booking_mark_success_failed", {
        bookingId,
        errorCode: "internal_error",
        statusCode: 500,
        durationMs: elapsed(),
        phoneMasked: maskPhoneForLog(data.phone),
      });
    }

    return NextResponse.json(successResponse, {
      status: 201,
    });
  } catch {
    try {
      releaseAntispamPending({
        db,
        idempotencyKey: data.idempotencyKey,
        fingerprint,
        acquiredAt,
      });
    } catch {
      logger.error("booking_pending_release_failed", {
        errorCode: "internal_error",
        statusCode: 500,
        durationMs: elapsed(),
        phoneMasked: maskPhoneForLog(data.phone),
      });
    }

    logger.error("booking_unexpected_error", {
      errorCode: "internal_error",
      statusCode: 500,
      durationMs: elapsed(),
      phoneMasked: maskPhoneForLog(data.phone),
    });

    return errorResponse(500, "internal_error");
  }
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  return handleBooking(request);
}

export async function GET(request: NextRequest): Promise<NextResponse> {
  return handleBooking(request);
}

export async function PUT(request: NextRequest): Promise<NextResponse> {
  return handleBooking(request);
}

export async function DELETE(request: NextRequest): Promise<NextResponse> {
  return handleBooking(request);
}

export async function PATCH(request: NextRequest): Promise<NextResponse> {
  return handleBooking(request);
}

export async function OPTIONS(request: NextRequest): Promise<NextResponse> {
  return handleBooking(request);
}
