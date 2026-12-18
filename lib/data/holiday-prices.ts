import type { SpecialPeriod } from "@/types";

export const HOLIDAY_PRICES_PATH = "/holiday-prices";

const allCottageIds = ["cottage-1", "cottage-2", "cottage-3", "cottage-4"];

export const specialPeriods: SpecialPeriod[] = [
  {
    id: "mock-new-year-2026",
    title: "Новогодние каникулы (dev/test mock)",
    startDate: "2026-12-31",
    endDate: "2027-01-02",
    isActive: true,
    isMock: true,
    description:
      "DEV/TEST mock. На проде не применяется автоматически и не должен отображаться как финальная цена.",
    cottageIds: ["cottage-1", "cottage-2"],
    cottageOffers: [
      {
        cottageId: "cottage-1",
        priceIncreasePercent: 10,
        prepayPercent: 50,
        prepayNonRefundable: true,
      },
      {
        cottageId: "cottage-2",
        priceIncreasePercent: 10,
        prepayPercent: 50,
        prepayNonRefundable: true,
      },
    ],
  },
  {
    id: "mock-may-2027",
    title: "Майские праздники (dev/test mock)",
    startDate: "2027-05-01",
    endDate: "2027-05-09",
    isActive: true,
    isMock: true,
    description:
      "DEV/TEST mock. На проде не применяется автоматически и не должен отображаться как финальная цена.",
    cottageIds: allCottageIds,
  },
];

export function getEffectiveSpecialPeriods(isProduction: boolean): SpecialPeriod[] {
  return specialPeriods.filter((period) => {
    if (!period.isActive) {
      return false;
    }

    if (isProduction && period.isMock) {
      return false;
    }

    return true;
  });
}

export function getSpecialPeriodsForCottage(
  cottageId: string,
  periods: readonly SpecialPeriod[],
): SpecialPeriod[] {
  return periods.filter((period) => period.cottageIds.includes(cottageId));
}
