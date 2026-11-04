import { afterEach, describe, expect, it, vi } from "vitest";
import { logger, maskPhoneForLog } from "@/lib/logger";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("logger", () => {
  it("masks Russian mobile phone for logs", () => {
    expect(maskPhoneForLog("+79991234567")).toBe("+7 999 ***-**-67");
    expect(maskPhoneForLog("89991234521")).toBe("+7 999 ***-**-21");
  });

  it("redacts invalid phone", () => {
    expect(maskPhoneForLog("bad-phone")).toBe("[phone redacted]");
  });

  it("does not log PII fields", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const unsafeContext = {
      bookingId: "ZG-261021-ABC123",
      errorCode: "smtp_timeout",
      phoneMasked: "+79991234567",
      fullName: "Иван Петров",
      email: "test@example.com",
      comment: "secret comment",
    };

    logger.error("booking_email_failed", unsafeContext);

    const logged = errorSpy.mock.calls[0]?.[0];

    expect(typeof logged).toBe("string");
    expect(logged).toContain("booking_email_failed");
    expect(logged).toContain("ZG-261021-ABC123");
    expect(logged).toContain("smtp_timeout");
    expect(logged).toContain("+7 999 ***-**-67");
    expect(logged).not.toContain("Иван");
    expect(logged).not.toContain("test@example.com");
    expect(logged).not.toContain("secret comment");
    expect(logged).not.toContain("1234567");
  });

  it("sanitizes unsafe event names", () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

    logger.warn("PII email@test.com", {});

    const logged = warnSpy.mock.calls[0]?.[0];

    expect(typeof logged).toBe("string");
    expect(logged).toContain("[event redacted]");
    expect(logged).not.toContain("email@test.com");
  });

  it("keeps already masked phone", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    logger.error("booking_duplicate", {
      phoneMasked: "+7 999 ***-**-67",
    });

    const logged = errorSpy.mock.calls[0]?.[0];

    expect(logged).toContain("+7 999 ***-**-67");
  });
});
