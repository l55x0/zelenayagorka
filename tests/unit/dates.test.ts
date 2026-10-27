import { describe, expect, it } from "vitest";
import {
  formatDateISO,
  getNights,
  getTodayYekaterinburg,
  getTomorrowYekaterinburg,
  isCheckInAllowed,
  isWeekendNight,
  parseDateISO,
} from "@/lib/dates";

describe("dates", () => {
  it("parses valid ISO dates", () => {
    const date = parseDateISO("2026-10-21");

    expect(date).not.toBeNull();
    expect(formatDateISO(date as Date)).toBe("2026-10-21");
  });

  it("rejects invalid ISO format", () => {
    expect(parseDateISO("21.10.2026")).toBeNull();
    expect(parseDateISO("2026-10-2")).toBeNull();
    expect(parseDateISO("2026-10-21T00:00:00Z")).toBeNull();
  });

  it("rejects impossible calendar dates", () => {
    expect(parseDateISO("2026-02-30")).toBeNull();
    expect(parseDateISO("2026-13-01")).toBeNull();
  });

  it("accepts leap day", () => {
    expect(parseDateISO("2028-02-29")).not.toBeNull();
  });

  it("resolves today in Asia/Yekaterinburg", () => {
    const now = new Date(Date.UTC(2026, 9, 21, 17, 0, 0));

    expect(getTodayYekaterinburg(now)).toBe("2026-10-21");
  });

  it("resolves timezone rollover correctly", () => {
    const now = new Date(Date.UTC(2026, 9, 21, 19, 0, 0));

    expect(getTodayYekaterinburg(now)).toBe("2026-10-22");
  });

  it("resolves tomorrow in Asia/Yekaterinburg", () => {
    const now = new Date(Date.UTC(2026, 9, 21, 17, 0, 0));

    expect(getTomorrowYekaterinburg(now)).toBe("2026-10-22");
  });

  it("calculates nights", () => {
    expect(getNights("2026-10-21", "2026-10-23")).toBe(2);
    expect(getNights("2026-10-21", "2026-10-21")).toBeNull();
    expect(getNights("2026-10-23", "2026-10-21")).toBeNull();
  });

  it("detects weekend nights", () => {
    expect(isWeekendNight(new Date(Date.UTC(2026, 9, 23)))).toBe(true);
    expect(isWeekendNight(new Date(Date.UTC(2026, 9, 24)))).toBe(true);
    expect(isWeekendNight(new Date(Date.UTC(2026, 9, 25)))).toBe(false);
  });

  it("allows check-in not earlier than tomorrow", () => {
    const now = new Date(Date.UTC(2026, 9, 21, 17, 0, 0));

    expect(isCheckInAllowed("2026-10-21", now)).toBe(false);
    expect(isCheckInAllowed("2026-10-22", now)).toBe(true);
    expect(isCheckInAllowed("2026-10-23", now)).toBe(true);
  });
});
