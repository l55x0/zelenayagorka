import { afterEach, describe, expect, it, vi } from "vitest";
import {
  NO_SELECTION_WARNING,
  SPECIAL_PERIOD_WARNING,
  calculatePreliminaryPrice,
} from "@/lib/pricing";

const now = new Date(Date.UTC(2026, 9, 21, 17, 0, 0));

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("pricing", () => {
  it("returns zero result when no cottage is selected", () => {
    const result = calculatePreliminaryPrice(
      {
        cottageIds: [],
        checkIn: "2026-10-23",
        checkOut: "2026-10-24",
        birthday: false,
      },
      { now, isProduction: true },
    );

    expect(result.valid).toBe(true);
    expect(result.warnings).toContain(NO_SELECTION_WARNING);
    expect(result.subtotal).toBe(0);
    expect(result.total).toBe(0);
    expect(result.estimatedPrepay).toBe(0);
    expect(result.depositTotal).toBe(0);
  });

  it("calculates one weekend night without discount", () => {
    const result = calculatePreliminaryPrice(
      {
        cottageIds: ["cottage-1"],
        checkIn: "2026-10-23",
        checkOut: "2026-10-24",
        birthday: false,
      },
      { now, isProduction: true },
    );

    expect(result.valid).toBe(true);
    expect(result.nights).toBe(1);
    expect(result.weekendNights).toBe(1);
    expect(result.weekdayNights).toBe(0);
    expect(result.subtotal).toBe(26_000);
    expect(result.discountRate).toBe(0);
    expect(result.discountAmount).toBe(0);
    expect(result.total).toBe(26_000);
    expect(result.estimatedPrepay).toBe(9_000);
    expect(result.depositTotal).toBe(10_000);
  });

  it("applies 10% discount for two nights", () => {
    const result = calculatePreliminaryPrice(
      {
        cottageIds: ["cottage-1"],
        checkIn: "2026-10-23",
        checkOut: "2026-10-25",
        birthday: false,
      },
      { now, isProduction: true },
    );

    expect(result.valid).toBe(true);
    expect(result.nights).toBe(2);
    expect(result.weekendNights).toBe(2);
    expect(result.subtotal).toBe(52_000);
    expect(result.discountRate).toBe(0.1);
    expect(result.discountAmount).toBe(5_200);
    expect(result.total).toBe(46_800);
    expect(result.estimatedPrepay).toBe(16_000);
  });

  it("applies 10% discount for birthday even for one night", () => {
    const result = calculatePreliminaryPrice(
      {
        cottageIds: ["cottage-1"],
        checkIn: "2026-10-23",
        checkOut: "2026-10-24",
        birthday: true,
      },
      { now, isProduction: true },
    );

    expect(result.valid).toBe(true);
    expect(result.discountRate).toBe(0.1);
    expect(result.discountAmount).toBe(2_600);
    expect(result.total).toBe(23_400);
    expect(result.estimatedPrepay).toBe(8_000);
  });

  it("does not stack discounts", () => {
    const result = calculatePreliminaryPrice(
      {
        cottageIds: ["cottage-1"],
        checkIn: "2026-10-23",
        checkOut: "2026-10-25",
        birthday: true,
      },
      { now, isProduction: true },
    );

    expect(result.discountRate).toBe(0.1);
    expect(result.discountAmount).toBe(5_200);
  });

  it("supports multi-cottage selection", () => {
    const result = calculatePreliminaryPrice(
      {
        cottageIds: ["cottage-1", "cottage-2"],
        checkIn: "2026-10-23",
        checkOut: "2026-10-24",
        birthday: false,
      },
      { now, isProduction: true },
    );

    expect(result.valid).toBe(true);
    expect(result.subtotal).toBe(41_000);
    expect(result.total).toBe(41_000);
    expect(result.estimatedPrepay).toBe(14_000);
    expect(result.depositTotal).toBe(15_000);
  });

  it("rejects unknown cottage", () => {
    const result = calculatePreliminaryPrice(
      {
        cottageIds: ["unknown"],
        checkIn: "2026-10-23",
        checkOut: "2026-10-24",
        birthday: false,
      },
      { now, isProduction: true },
    );

    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  it("rejects past check-in", () => {
    const result = calculatePreliminaryPrice(
      {
        cottageIds: ["cottage-1"],
        checkIn: "2026-10-21",
        checkOut: "2026-10-22",
        birthday: false,
      },
      { now, isProduction: true },
    );

    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Дата заезда не может быть раньше завтрашнего дня.");
  });

  it("shows special period warning without changing calculation", () => {
    const result = calculatePreliminaryPrice(
      {
        cottageIds: ["cottage-1"],
        checkIn: "2026-10-23",
        checkOut: "2026-10-24",
        birthday: false,
      },
      {
        now,
        isProduction: true,
        specialPeriods: [
          {
            id: "test-period",
            title: "Test period",
            startDate: "2026-10-23",
            endDate: "2026-10-23",
            isActive: true,
            cottageIds: ["cottage-1"],
          },
        ],
      },
    );

    expect(result.valid).toBe(true);
    expect(result.specialPeriodDetected).toBe(true);
    expect(result.affectedCottageIds).toEqual(["cottage-1"]);
    expect(result.warnings).toContain(SPECIAL_PERIOD_WARNING);
    expect(result.subtotal).toBe(26_000);
    expect(result.total).toBe(26_000);
  });

  it("includes mock special periods in the production demo build", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_DEMO_MODE", "true");

    const result = calculatePreliminaryPrice(
      {
        cottageIds: ["cottage-1"],
        checkIn: "2026-12-31",
        checkOut: "2027-01-01",
        birthday: false,
      },
      { now },
    );

    expect(result.specialPeriodDetected).toBe(true);
    expect(result.affectedCottageIds).toEqual(["cottage-1"]);
  });

  it("filters mock special periods out in production", () => {
    const input = {
      cottageIds: ["cottage-1"],
      checkIn: "2026-12-31",
      checkOut: "2027-01-01",
      birthday: false,
    };

    const devResult = calculatePreliminaryPrice(input, {
      now,
      isProduction: false,
    });

    const prodResult = calculatePreliminaryPrice(input, {
      now,
      isProduction: true,
    });

    expect(devResult.specialPeriodDetected).toBe(true);
    expect(prodResult.specialPeriodDetected).toBe(false);
    expect(devResult.subtotal).toBe(prodResult.subtotal);
  });
});
