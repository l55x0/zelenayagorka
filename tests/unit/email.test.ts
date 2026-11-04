import { describe, expect, it, vi } from "vitest";
import {
  buildBookingEmailMessage,
  escapeHtml,
  sendBookingEmail,
  type BookingEmailData,
} from "@/lib/email";

const baseData: BookingEmailData = {
  bookingId: "ZG-261021-ABC123",
  fullName: "Иван Петров",
  phone: "+79991234567",
  email: "test@example.com",
  objectIds: ["cottage-2", "additional-services"],
  checkIn: "2026-10-23",
  checkOut: "2026-10-25",
  guests: 2,
  birthday: true,
  comment: "Просьба привезти дрова",
  consentVersion: "2026-10-21-v1",
  submittedAt: new Date(Date.UTC(2026, 9, 21, 17, 0, 0)),
};

describe("email", () => {
  it("escapes HTML", () => {
    expect(escapeHtml('<script>alert("x")</script>')).toBe(
      "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;",
    );
  });

  it("builds subject with masked phone and no full national number", () => {
    const message = buildBookingEmailMessage(baseData);

    expect(message.subject).toContain("ZG-261021-ABC123");
    expect(message.subject).toContain("+7 999 ***-**-67");
    expect(message.subject).not.toContain("1234567");
  });

  it("includes full formatted phone in body", () => {
    const message = buildBookingEmailMessage(baseData);

    expect(message.text).toContain("+7 999 123-45-67");
    expect(message.html).toContain("+7 999 123-45-67");
  });

  it("does not include calculator fields or calculation labels", () => {
    const message = buildBookingEmailMessage(baseData);
    const combined = `${message.subject}\n${message.text}\n${message.html}`;

    expect(combined).not.toMatch(/calculatorSnapshot/i);
    expect(combined).not.toMatch(/subtotal/i);
    expect(combined).not.toMatch(/discountAmount/i);
    expect(combined).not.toMatch(/estimatedPrepay/i);
    expect(combined).not.toMatch(/depositTotal/i);

    expect(message.text).not.toContain("Базовая стоимость:");
    expect(message.text).not.toContain("Скидка:");
    expect(message.text).not.toContain("Итого:");
    expect(message.text).not.toContain("Предоплата:");
    expect(message.text).not.toContain("Залог:");
  });

  it("escapes user comment in HTML", () => {
    const message = buildBookingEmailMessage({
      ...baseData,
      comment: '<script>alert("xss")</script>',
    });

    expect(message.html).not.toContain('<script>alert("xss")</script>');
    expect(message.html).toContain("&lt;script&gt;");
  });

  it("adds soft warning for guests over 30", () => {
    const message = buildBookingEmailMessage({
      ...baseData,
      guests: 31,
    });

    expect(message.text).toContain("Гостей больше 30");
    expect(message.html).toContain("Гостей больше 30");
  });

  it("does not create transport in dry-run", async () => {
    const transportFactory = vi.fn();

    await sendBookingEmail(baseData, {
      dryRun: true,
      transportFactory: transportFactory as never,
    });

    expect(transportFactory).not.toHaveBeenCalled();
  });

  it("calls sendMail in non-dry-run", async () => {
    const sendMail = vi.fn().mockResolvedValue({ messageId: "test" });
    const transportFactory = vi.fn().mockReturnValue({ sendMail });

    await sendBookingEmail(baseData, {
      dryRun: false,
      transportFactory: transportFactory as never,
      timeoutMs: 1000,
    });

    expect(transportFactory).toHaveBeenCalledTimes(1);
    expect(sendMail).toHaveBeenCalledTimes(1);
    expect(sendMail).toHaveBeenCalledWith(
      expect.objectContaining({
        subject: expect.stringContaining("ZG-261021-ABC123"),
        text: expect.stringContaining("Заявка с сайта"),
        html: expect.stringContaining("Заявка с сайта"),
      }),
    );
  });

  it("rejects with smtp_timeout when sendMail hangs", async () => {
    const transportFactory = () => ({
      sendMail: () => new Promise<never>(() => {}),
    });

    await expect(
      sendBookingEmail(baseData, {
        dryRun: false,
        transportFactory: transportFactory as never,
        timeoutMs: 20,
      }),
    ).rejects.toThrow("smtp_timeout");
  });
});
