import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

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
  BOOKING_FORM_ENABLED: "true",
};

function applyEnv(): void {
  for (const [key, value] of Object.entries(TEST_ENV)) {
    process.env[key] = value;
  }
}

function newIdempotencyKey(): string {
  return crypto.randomUUID();
}

function validPayload(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    fullName: "Иван Иванов",
    objectIds: ["cottage-1"],
    checkIn: "2030-01-10",
    checkOut: "2030-01-12",
    guests: 2,
    phone: "+79991234567",
    email: "guest@example.com",
    comment: "Проверочная заявка",
    birthday: false,
    consent: true,
    website: "",
    idempotencyKey: newIdempotencyKey(),
    ...overrides,
  };
}

function createRequest(
  body?: unknown,
  init: {
    method?: string;
    headers?: Record<string, string>;
    rawBody?: string;
  } = {},
): NextRequest {
  const headers = new Headers(init.headers);

  if (!headers.has("origin")) {
    headers.set("origin", "http://localhost:3000");
  }

  if (!headers.has("sec-fetch-site")) {
    headers.set("sec-fetch-site", "same-origin");
  }

  let requestBody: string | undefined;

  if (init.rawBody !== undefined) {
    requestBody = init.rawBody;

    if (!headers.has("content-type")) {
      headers.set("content-type", "application/json");
    }
  } else if (body !== undefined) {
    requestBody = JSON.stringify(body);

    if (!headers.has("content-type")) {
      headers.set("content-type", "application/json");
    }
  }

  return new NextRequest("http://localhost:3000/api/booking", {
    method: init.method ?? "POST",
    headers,
    body: requestBody,
  });
}

describe("POST /api/booking", () => {
  beforeEach(() => {
    vi.resetModules();
    applyEnv();
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.doUnmock("@/lib/email");
  });

  it("returns service unavailable when booking is disabled", async () => {
    process.env.BOOKING_FORM_ENABLED = "false";
    const route = await import("@/app/api/booking/route");
    const response = await route.POST(createRequest(validPayload()));
    const json = (await response.json()) as { ok?: boolean; error?: string };

    expect(response.status).toBe(503);
    expect(json.ok).toBe(false);
    expect(json.error).toBe("service_unavailable");
  });

  it("accepts a valid booking request", async () => {
    const route = await import("@/app/api/booking/route");
    const response = await route.POST(createRequest(validPayload()));
    const json = (await response.json()) as {
      ok?: boolean;
      bookingId?: string;
      message?: string;
    };

    expect(response.status).toBe(201);
    expect(json.ok).toBe(true);
    expect(json.bookingId).toMatch(/^ZG-/);
    expect(typeof json.message).toBe("string");
  });

  it("rejects non-POST methods", async () => {
    const route = await import("@/app/api/booking/route");
    const response = await route.GET(createRequest(undefined, { method: "GET" }));
    const json = (await response.json()) as {
      ok?: boolean;
      error?: string;
    };

    expect(response.status).toBe(405);
    expect(response.headers.get("allow")).toBe("POST");
    expect(json.ok).toBe(false);
    expect(json.error).toBe("method_not_allowed");
  });

  it("rejects unsupported media type", async () => {
    const route = await import("@/app/api/booking/route");
    const response = await route.POST(
      createRequest(validPayload(), {
        headers: {
          "content-type": "text/plain",
        },
      }),
    );
    const json = (await response.json()) as {
      ok?: boolean;
      error?: string;
    };

    expect(response.status).toBe(415);
    expect(json.ok).toBe(false);
    expect(json.error).toBe("unsupported_media_type");
  });

  it("rejects invalid JSON with invalid_json", async () => {
    const route = await import("@/app/api/booking/route");
    const response = await route.POST(
      createRequest(undefined, {
        rawBody: "{",
      }),
    );
    const json = (await response.json()) as {
      ok?: boolean;
      error?: string;
    };

    expect(response.status).toBe(400);
    expect(json.ok).toBe(false);
    expect(json.error).toBe("invalid_json");
  });

  it("rejects oversized payload", async () => {
    const route = await import("@/app/api/booking/route");
    const hugeComment = "x".repeat(70 * 1024);
    const rawBody = JSON.stringify(validPayload({ comment: hugeComment }));

    const response = await route.POST(
      createRequest(undefined, {
        rawBody,
      }),
    );
    const json = (await response.json()) as {
      ok?: boolean;
      error?: string;
    };

    expect(response.status).toBe(413);
    expect(json.ok).toBe(false);
    expect(json.error).toBe("payload_too_large");
  });

  it("rejects cross-origin requests", async () => {
    const route = await import("@/app/api/booking/route");
    const response = await route.POST(
      createRequest(validPayload(), {
        headers: {
          origin: "https://evil.example",
          "sec-fetch-site": "cross-site",
        },
      }),
    );
    const json = (await response.json()) as {
      ok?: boolean;
      error?: string;
    };

    expect(response.status).toBe(403);
    expect(json.ok).toBe(false);
    expect(json.error).toBe("forbidden");
  });

  it("rejects unknown calculator fields via strict validation", async () => {
    const route = await import("@/app/api/booking/route");
    const response = await route.POST(createRequest(validPayload({ total: 12345 })));
    const json = (await response.json()) as {
      ok?: boolean;
      error?: string;
      fields?: Record<string, string>;
    };

    expect(response.status).toBe(400);
    expect(json.ok).toBe(false);
    expect(json.error).toBe("validation_error");
    expect(json.fields).toBeDefined();
  });

  it("returns fake success for honeypot submissions", async () => {
    const route = await import("@/app/api/booking/route");
    const response = await route.POST(
      createRequest(validPayload({ website: "https://spam.example" })),
    );
    const json = (await response.json()) as {
      ok?: boolean;
      bookingId?: string;
    };

    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
    expect(json.bookingId).toBe("ZG-REJECTED");
  });

  it("replays the same idempotency key", async () => {
    const route = await import("@/app/api/booking/route");
    const payload = validPayload();

    const first = await route.POST(createRequest(payload));
    const firstJson = (await first.json()) as {
      ok?: boolean;
      bookingId?: string;
    };

    const second = await route.POST(createRequest(payload));
    const secondJson = (await second.json()) as {
      ok?: boolean;
      bookingId?: string;
    };

    expect(first.status).toBe(201);
    expect(second.status).toBe(200);
    expect(firstJson.ok).toBe(true);
    expect(secondJson.ok).toBe(true);
    expect(secondJson.bookingId).toBe(firstJson.bookingId);
  });

  it("rejects duplicate fingerprint with a different idempotency key", async () => {
    const route = await import("@/app/api/booking/route");
    const payload = validPayload();

    const first = await route.POST(createRequest(payload));
    expect(first.status).toBe(201);

    const second = await route.POST(
      createRequest({
        ...payload,
        idempotencyKey: newIdempotencyKey(),
      }),
    );
    const json = (await second.json()) as {
      ok?: boolean;
      error?: string;
    };

    expect(second.status).toBe(409);
    expect(json.ok).toBe(false);
    expect(json.error).toBe("duplicate_request");
  });

  it("returns email_send_failed when SMTP transport fails", async () => {
    vi.doMock("@/lib/email", async (importOriginal) => {
      const actual = await importOriginal<typeof import("@/lib/email")>();

      return {
        ...actual,
        sendBookingEmail: vi.fn(async () => {
          throw new Error("smtp_timeout");
        }),
      };
    });

    const route = await import("@/app/api/booking/route");
    const response = await route.POST(createRequest(validPayload()));
    const json = (await response.json()) as {
      ok?: boolean;
      error?: string;
    };

    expect(response.status).toBe(502);
    expect(json.ok).toBe(false);
    expect(json.error).toBe("email_send_failed");
  });
});
