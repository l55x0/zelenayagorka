import { describe, expect, it } from "vitest";

import { getInitialSelection } from "@/lib/booking-selection";
import { additionalServicesId } from "@/lib/data/services";

describe("getInitialSelection", () => {
  it("returns an empty selection when no query parameter is supplied", () => {
    expect(getInitialSelection(undefined)).toEqual({ objectIds: [], comment: "" });
  });

  it("selects a cottage using its slug", () => {
    expect(getInitialSelection("cottage-1")).toEqual({
      objectIds: ["cottage-1"],
      comment: "",
    });
  });

  it("preselects additional services and adds the requested service as a comment", () => {
    expect(getInitialSelection("chan")).toEqual({
      objectIds: [additionalServicesId],
      comment: "Интересует услуга «Чан».",
    });
  });

  it("ignores unknown query parameters", () => {
    expect(getInitialSelection("not-a-service")).toEqual({ objectIds: [], comment: "" });
  });
});
