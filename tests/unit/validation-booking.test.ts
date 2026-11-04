import { describe, expect, it } from "vitest";
import { bookingSchema, isHoneypotFilled, validateBookingRequest } from "@/lib/validation/booking";

const NOW = new Date(Date.UTC(2026, 9, 21, 17, 0, 0));

function validInput(overrides: Record<string, unknown> = {}) {
  return {
    fullName: "Иван Петров",
    objectIds: ["cottage-1", "additional-services"],
    checkIn: "2026-10-23",
    checkOut: "2026-10-25",
    guests: 2,
    phone: "+7 999 123-45-67",
    email: "Test@Example.COM",
    comment: "Просьба привезти дрова",
    birthday: true,
    consent: true,
    website: "",
    idempotencyKey: "550e8400-e29b-41d4-a716-446655440000",
    ...overrides,
  };
}

describe("booking validation", () => {
  it("accepts a fully valid request", () => {
    const result = validateBookingRequest(validInput(), { now: NOW });

    expect(result.ok).toBe(true);

    if (!result.ok) {
      return;
    }

    expect(result.data.fullName).toBe("Иван Петров");
    expect(result.data.objectIds).toEqual(["additional-services", "cottage-1"]);
    expect(result.data.phone).toBe("+79991234567");
    expect(result.data.email).toBe("test@example.com");
    expect(result.data.comment).toBe("Просьба привезти дрова");
    expect(result.data.consent).toBe(true);
    expect(result.data.website).toBe("");
  });

  it("rejects unknown fields via .strict()", () => {
    const result = validateBookingRequest(validInput({ calculatorSnapshot: { total: 50000 } }), {
      now: NOW,
    });

    expect(result.ok).toBe(false);
  });

  it("rejects subtotal field", () => {
    const result = validateBookingRequest(validInput({ subtotal: 50000 }), {
      now: NOW,
    });

    expect(result.ok).toBe(false);
  });

  it("rejects empty objectIds", () => {
    const result = validateBookingRequest(validInput({ objectIds: [] }), { now: NOW });

    expect(result.ok).toBe(false);

    if (result.ok) {
      return;
    }

    expect(result.fields.objectIds).toBeDefined();
  });

  it("rejects unknown objectId", () => {
    const result = validateBookingRequest(validInput({ objectIds: ["unknown-cottage"] }), {
      now: NOW,
    });

    expect(result.ok).toBe(false);

    if (result.ok) {
      return;
    }

    expect(result.fields.objectIds).toContain("Неизвестный объект");
  });

  it("rejects duplicate objectIds", () => {
    const result = validateBookingRequest(validInput({ objectIds: ["cottage-1", "cottage-1"] }), {
      now: NOW,
    });

    expect(result.ok).toBe(false);

    if (result.ok) {
      return;
    }

    expect(result.fields.objectIds).toContain("Дубликаты");
  });

  it("rejects invalid phone", () => {
    const result = validateBookingRequest(validInput({ phone: "12345" }), { now: NOW });

    expect(result.ok).toBe(false);

    if (result.ok) {
      return;
    }

    expect(result.fields.phone).toBeDefined();
  });

  it("rejects invalid email", () => {
    const result = validateBookingRequest(validInput({ email: "not-an-email" }), { now: NOW });

    expect(result.ok).toBe(false);

    if (result.ok) {
      return;
    }

    expect(result.fields.email).toBeDefined();
  });

  it("rejects fullName shorter than 2 after normalization", () => {
    const result = validateBookingRequest(validInput({ fullName: " " }), { now: NOW });

    expect(result.ok).toBe(false);
  });

  it("rejects fullName longer than 100", () => {
    const result = validateBookingRequest(validInput({ fullName: "А".repeat(101) }), { now: NOW });

    expect(result.ok).toBe(false);
  });

  it("normalizes fullName by collapsing whitespace", () => {
    const result = validateBookingRequest(validInput({ fullName: "  Иван    Петров  " }), {
      now: NOW,
    });

    expect(result.ok).toBe(true);

    if (!result.ok) {
      return;
    }

    expect(result.data.fullName).toBe("Иван Петров");
  });

  it("normalizes email to lowercase", () => {
    const result = validateBookingRequest(validInput({ email: "  TEST@Example.COM  " }), {
      now: NOW,
    });

    expect(result.ok).toBe(true);

    if (!result.ok) {
      return;
    }

    expect(result.data.email).toBe("test@example.com");
  });

  it("normalizes phone to +7XXXXXXXXXX", () => {
    const result = validateBookingRequest(validInput({ phone: "8 (999) 123-45-67" }), { now: NOW });

    expect(result.ok).toBe(true);

    if (!result.ok) {
      return;
    }

    expect(result.data.phone).toBe("+79991234567");
  });

  it("sorts objectIds lexicographically", () => {
    const result = validateBookingRequest(
      validInput({ objectIds: ["cottage-3", "cottage-1", "additional-services"] }),
      { now: NOW },
    );

    expect(result.ok).toBe(true);

    if (!result.ok) {
      return;
    }

    expect(result.data.objectIds).toEqual(["additional-services", "cottage-1", "cottage-3"]);
  });

  it("rejects guests less than 1", () => {
    const result = validateBookingRequest(validInput({ guests: 0 }), { now: NOW });

    expect(result.ok).toBe(false);
  });

  it("rejects guests greater than 100", () => {
    const result = validateBookingRequest(validInput({ guests: 101 }), { now: NOW });

    expect(result.ok).toBe(false);
  });

  it("rejects checkIn not in YYYY-MM-DD format", () => {
    const result = validateBookingRequest(validInput({ checkIn: "23.10.2026" }), { now: NOW });

    expect(result.ok).toBe(false);
  });

  it("rejects checkOut not in YYYY-MM-DD format", () => {
    const result = validateBookingRequest(validInput({ checkOut: "25/10/2026" }), { now: NOW });

    expect(result.ok).toBe(false);
  });

  it("rejects checkOut equal to checkIn", () => {
    const result = validateBookingRequest(
      validInput({ checkIn: "2026-10-23", checkOut: "2026-10-23" }),
      { now: NOW },
    );

    expect(result.ok).toBe(false);

    if (result.ok) {
      return;
    }

    expect(result.fields.checkOut).toBeDefined();
  });

  it("rejects checkOut before checkIn", () => {
    const result = validateBookingRequest(
      validInput({ checkIn: "2026-10-25", checkOut: "2026-10-23" }),
      { now: NOW },
    );

    expect(result.ok).toBe(false);
  });

  it("rejects checkIn earlier than tomorrow", () => {
    const result = validateBookingRequest(
      validInput({ checkIn: "2026-10-21", checkOut: "2026-10-22" }),
      { now: NOW },
    );

    expect(result.ok).toBe(false);

    if (result.ok) {
      return;
    }

    expect(result.fields.checkIn).toContain("раньше завтрашнего дня");
  });

  it("allows checkIn tomorrow", () => {
    const result = validateBookingRequest(
      validInput({ checkIn: "2026-10-22", checkOut: "2026-10-23" }),
      { now: NOW },
    );

    expect(result.ok).toBe(true);
  });

  it("rejects nights greater than 365", () => {
    const result = validateBookingRequest(
      validInput({ checkIn: "2026-10-23", checkOut: "2027-10-24" }),
      { now: NOW },
    );

    expect(result.ok).toBe(false);

    if (result.ok) {
      return;
    }

    expect(result.fields.checkOut).toContain("365");
  });

  it("rejects comment longer than 1000 after stripping", () => {
    const result = validateBookingRequest(validInput({ comment: "А".repeat(1001) }), { now: NOW });

    expect(result.ok).toBe(false);
  });

  it("strips control characters from comment", () => {
    const result = validateBookingRequest(validInput({ comment: "hello\x00world\x1F" }), {
      now: NOW,
    });

    expect(result.ok).toBe(true);

    if (!result.ok) {
      return;
    }

    expect(result.data.comment).toBe("helloworld");
  });

  it("rejects consent not true", () => {
    const result = validateBookingRequest(validInput({ consent: false }), { now: NOW });

    expect(result.ok).toBe(false);
  });

  it("rejects consent as string", () => {
    const result = validateBookingRequest(validInput({ consent: "yes" }), { now: NOW });

    expect(result.ok).toBe(false);
  });

  it("rejects idempotencyKey not UUID", () => {
    const result = validateBookingRequest(validInput({ idempotencyKey: "not-a-uuid" }), {
      now: NOW,
    });

    expect(result.ok).toBe(false);

    if (result.ok) {
      return;
    }

    expect(result.fields.idempotencyKey).toBeDefined();
  });

  it("accepts valid UUID idempotencyKey", () => {
    const result = validateBookingRequest(
      validInput({ idempotencyKey: "123e4567-e89b-12d3-a456-426614174000" }),
      { now: NOW },
    );

    expect(result.ok).toBe(true);
  });

  it("detects honeypot filled", () => {
    expect(isHoneypotFilled("")).toBe(false);
    expect(isHoneypotFilled("   ")).toBe(false);
    expect(isHoneypotFilled("spam-site.com")).toBe(true);
  });

  it("allows only additional-services as objectIds", () => {
    const result = validateBookingRequest(validInput({ objectIds: ["additional-services"] }), {
      now: NOW,
    });

    expect(result.ok).toBe(true);

    if (!result.ok) {
      return;
    }

    expect(result.data.objectIds).toEqual(["additional-services"]);
  });

  it("allows all 5 object IDs", () => {
    const result = validateBookingRequest(
      validInput({
        objectIds: ["cottage-1", "cottage-2", "cottage-3", "cottage-4", "additional-services"],
      }),
      { now: NOW },
    );

    expect(result.ok).toBe(true);
  });

  it("rejects more than 5 objectIds", () => {
    const result = validateBookingRequest(
      validInput({
        objectIds: [
          "cottage-1",
          "cottage-2",
          "cottage-3",
          "cottage-4",
          "additional-services",
          "cottage-1",
        ],
      }),
      { now: NOW },
    );

    expect(result.ok).toBe(false);
  });

  it("bookingSchema is exported for client-side resolver", () => {
    expect(bookingSchema).toBeDefined();
    expect(typeof bookingSchema.safeParse).toBe("function");
  });

  it("returns root error when no field-level issues", () => {
    const result = validateBookingRequest(null, { now: NOW });

    expect(result.ok).toBe(false);

    if (result.ok) {
      return;
    }

    expect(result.fields.root).toBeDefined();
  });
});
