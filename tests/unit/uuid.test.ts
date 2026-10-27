import { describe, expect, it } from "vitest";
import { generateBookingId, generateUuid, isValidUuid } from "@/lib/uuid";

describe("uuid", () => {
  it("generates valid UUID", () => {
    expect(isValidUuid(generateUuid())).toBe(true);
  });

  it("generates booking id in normative format", () => {
    const now = new Date(Date.UTC(2026, 9, 21, 17, 0, 0));
    const bookingId = generateBookingId(now);

    expect(bookingId).toMatch(/^ZG-261021-[A-Z0-9]{6}$/);
  });

  it("does not accept invalid UUID", () => {
    expect(isValidUuid("not-a-uuid")).toBe(false);
    expect(isValidUuid("00000000-0000-0000-0000-000000000000")).toBe(false);
  });
});
