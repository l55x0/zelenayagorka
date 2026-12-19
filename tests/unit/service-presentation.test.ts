import { describe, expect, it } from "vitest";

import { getServiceBySlug } from "@/lib/data/services";
import {
  getServiceDescription,
  getServicePriceSummary,
  getServiceRateRows,
  getServiceSeasonLabel,
  getServiceShortDescription,
} from "@/lib/service-presentation";

function requireService(slug: string) {
  const service = getServiceBySlug(slug);
  if (!service) {
    throw new Error(`Missing test service: ${slug}`);
  }
  return service;
}

describe("service presentation", () => {
  it("uses non-speculative copy while the customer descriptions are TODOs", () => {
    const service = requireService("banya-1");
    expect(getServiceShortDescription(service)).toBe("Краткое описание услуги уточняется.");
    expect(getServiceDescription(service)).not.toContain("TODO:");
    expect(getServiceDescription(service)).toContain("уточняется");
  });

  it("formats weekday and weekend rates without hiding their difference", () => {
    expect(getServiceRateRows(requireService("banya-1"))).toEqual([
      { label: "Будни", value: "2 000 ₽ / час" },
      { label: "Выходные", value: "3 000 ₽ / час" },
    ]);
  });

  it("formats gazebo prices per 10 hours without the package label", () => {
    expect(getServiceRateRows(requireService("besedka"))).toEqual([
      { label: "Будни", value: "4 000 ₽ / 10 ч" },
      { label: "Выходные", value: "8 000 ₽ / 10 ч" },
    ]);
  });

  it("uses a single rate for services with identical weekday and weekend prices", () => {
    expect(getServiceRateRows(requireService("palatka"))).toEqual([
      { label: "Стоимость", value: "5 000 ₽ / сутки" },
    ]);
  });

  it("shows request-only services without publishing a price", () => {
    const service = requireService("sup-board");
    expect(getServicePriceSummary(service)).toBe("Цена по запросу");
    expect(getServiceRateRows(service)).toEqual([{ label: "Стоимость", value: "Цена по запросу" }]);
  });

  it("uses season names and a concise card price summary", () => {
    expect(getServiceSeasonLabel("all-year")).toBe("Всесезонно");
    expect(getServiceSeasonLabel("summer")).toBe("Лето");
    expect(getServicePriceSummary(requireService("palatka"))).toBe("от 5 000 ₽ / сутки");
  });
});
