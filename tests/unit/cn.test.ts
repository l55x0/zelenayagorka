import { describe, expect, it } from "vitest";

import { cn } from "@/lib/cn";

describe("cn", () => {
  it("joins truthy class names with spaces", () => {
    expect(cn("a", "b", "c")).toBe("a b c");
  });

  it("drops falsy and nullish values", () => {
    expect(cn("a", false, "b", null, undefined, "c", 0, "")).toBe("a b c");
  });

  it("returns empty string when there are no classes", () => {
    expect(cn()).toBe("");
  });
});
