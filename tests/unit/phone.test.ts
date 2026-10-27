import { describe, expect, it } from "vitest";
import { isValidRussianPhone, normalizeRussianPhone } from "@/lib/phone";

describe("phone", () => {
  it("normalizes supported Russian phone formats", () => {
    expect(normalizeRussianPhone("+7 999 123-45-67")).toBe("+79991234567");
    expect(normalizeRussianPhone("8 999 123-45-67")).toBe("+79991234567");
    expect(normalizeRussianPhone("7 999 123-45-67")).toBe("+79991234567");
    expect(normalizeRussianPhone("+7(999)123-45-67")).toBe("+79991234567");
    expect(normalizeRussianPhone("89991234567")).toBe("+79991234567");
    expect(normalizeRussianPhone("+73431234567")).toBe("+73431234567");
    expect(normalizeRussianPhone("9991234567")).toBe("+79991234567");
  });

  it("rejects invalid phone numbers", () => {
    expect(normalizeRussianPhone("")).toBeNull();
    expect(normalizeRussianPhone("123")).toBeNull();
    expect(normalizeRussianPhone("+1 999 123-45-67")).toBeNull();
    expect(normalizeRussianPhone("+7 099 123-45-67")).toBeNull();
    expect(normalizeRussianPhone("+7 199 123-45-67")).toBeNull();
    expect(normalizeRussianPhone("+7 999 123-45")).toBeNull();
  });

  it("validates normalized phone numbers", () => {
    expect(isValidRussianPhone("+79991234567")).toBe(true);
    expect(isValidRussianPhone("+73431234567")).toBe(true);
    expect(isValidRussianPhone("+70991234567")).toBe(false);
    expect(isValidRussianPhone("79991234567")).toBe(false);
  });
});
