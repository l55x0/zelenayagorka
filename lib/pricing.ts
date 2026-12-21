import type { CalculatorInput, CalculatorResult, SpecialPeriod } from "@/types";
import { getCottagesByIds } from "@/lib/data/cottages";
import {
  HOLIDAY_PRICES_PATH,
  getEffectiveSpecialPeriods,
  getSpecialPeriodsForCottage,
} from "@/lib/data/holiday-prices";
import {
  forEachNight,
  getNights,
  isCheckInAllowed,
  isWeekendNight,
  parseDateISO,
} from "@/lib/dates";

export const DISCOUNT_RATE = 0.1;
export const MIN_NIGHTS = 1;
export const MAX_NIGHTS = 365;
export const PREPAY_DIVISOR = 3;
export const PREPAY_ROUND_STEP = 1000;

export const NO_SELECTION_WARNING = "Выберите коттедж для предварительного расчёта.";

export const SPECIAL_PERIOD_WARNING =
  "Внимание! Выбраны даты специального периода. " +
  "В праздничные периоды цена, скидка и размер предоплаты могут отличаться. " +
  "Актуальные условия смотрите на странице праздничных тарифов. " +
  "Итоговую стоимость подтверждает менеджер.";

export type CalculateOptions = {
  now?: Date;
  isProduction?: boolean;
  specialPeriods?: readonly SpecialPeriod[];
};

function baseResult(): CalculatorResult {
  return {
    valid: false,
    errors: [],
    warnings: [],
    nights: 0,
    weekdayNights: 0,
    weekendNights: 0,
    subtotal: null,
    discountRate: 0,
    discountAmount: null,
    total: null,
    estimatedPrepay: null,
    depositTotal: null,
    specialPeriodDetected: false,
    affectedCottageIds: [],
    specialPeriodUrl: HOLIDAY_PRICES_PATH,
  };
}

function invalidResult(errors: string[], nights: number): CalculatorResult {
  return {
    ...baseResult(),
    valid: false,
    errors,
    nights,
  };
}

function zeroResult(warnings: string[], nights: number): CalculatorResult {
  return {
    ...baseResult(),
    valid: true,
    warnings,
    nights,
    subtotal: 0,
    discountRate: 0,
    discountAmount: 0,
    total: 0,
    estimatedPrepay: 0,
    depositTotal: 0,
  };
}

function defaultIsProduction(): boolean {
  return (
    typeof process !== "undefined" &&
    process.env.NODE_ENV === "production" &&
    process.env.NEXT_PUBLIC_DEMO_MODE !== "true"
  );
}

export function calculatePreliminaryPrice(
  input: CalculatorInput,
  options: CalculateOptions = {},
): CalculatorResult {
  const now = options.now ?? new Date();
  const errors: string[] = [];

  const nights = getNights(input.checkIn, input.checkOut);

  if (nights === null) {
    errors.push("Укажите корректные даты заезда и выезда.");
  } else {
    if (nights < MIN_NIGHTS) {
      errors.push("Минимальный срок — 1 ночь.");
    }

    if (nights > MAX_NIGHTS) {
      errors.push("Максимальный срок — 365 ночей.");
    }
  }

  if (!isCheckInAllowed(input.checkIn, now)) {
    errors.push("Дата заезда не может быть раньше завтрашнего дня.");
  }

  const totalNights = nights ?? 0;

  if (errors.length > 0) {
    return invalidResult(errors, totalNights);
  }

  const uniqueIds = Array.from(new Set(input.cottageIds));

  if (uniqueIds.length !== input.cottageIds.length) {
    return invalidResult(["Дубликаты коттеджей недопустимы."], totalNights);
  }

  if (uniqueIds.length === 0) {
    return zeroResult([NO_SELECTION_WARNING], totalNights);
  }

  const selectedCottages = getCottagesByIds(uniqueIds);

  if (selectedCottages.length !== uniqueIds.length) {
    return invalidResult(["Один или несколько выбранных коттеджей неизвестны."], totalNights);
  }

  let weekdayNights = 0;
  let weekendNights = 0;
  const nightDates: Date[] = [];

  const didIterateNights = forEachNight(input.checkIn, input.checkOut, (night) => {
    nightDates.push(night);

    if (isWeekendNight(night)) {
      weekendNights += 1;
    } else {
      weekdayNights += 1;
    }
  });

  if (!didIterateNights) {
    return invalidResult(["Не удалось обработать диапазон дат."], totalNights);
  }

  const subtotal = selectedCottages.reduce(
    (sum, cottage) =>
      sum + cottage.weekdayPrice * weekdayNights + cottage.weekendPrice * weekendNights,
    0,
  );

  const hasDiscount = totalNights >= 2 || input.birthday;
  const discountRate = hasDiscount ? DISCOUNT_RATE : 0;
  const discountAmount = Math.round(subtotal * discountRate);
  const total = subtotal - discountAmount;

  const estimatedPrepay =
    total > 0 ? Math.ceil(total / PREPAY_DIVISOR / PREPAY_ROUND_STEP) * PREPAY_ROUND_STEP : 0;

  const depositTotal = selectedCottages.reduce((sum, cottage) => sum + cottage.deposit, 0);

  const isProduction = options.isProduction ?? defaultIsProduction();
  const periods = options.specialPeriods ?? getEffectiveSpecialPeriods(isProduction);
  const affectedIds = new Set<string>();

  for (const cottage of selectedCottages) {
    const cottagePeriods = getSpecialPeriodsForCottage(cottage.id, periods);

    if (cottagePeriods.length === 0) {
      continue;
    }

    let isAffected = false;

    for (const night of nightDates) {
      for (const period of cottagePeriods) {
        const start = parseDateISO(period.startDate);
        const end = parseDateISO(period.endDate);

        if (!start || !end) {
          continue;
        }

        if (night.getTime() >= start.getTime() && night.getTime() <= end.getTime()) {
          isAffected = true;
          break;
        }
      }

      if (isAffected) {
        break;
      }
    }

    if (isAffected) {
      affectedIds.add(cottage.id);
    }
  }

  const warnings: string[] = [];

  if (affectedIds.size > 0) {
    warnings.push(SPECIAL_PERIOD_WARNING);

    const affectedNames = selectedCottages
      .filter((cottage) => affectedIds.has(cottage.id))
      .map((cottage) => cottage.name)
      .join(", ");

    warnings.push(`Спец-тариф может применяться к: ${affectedNames}.`);
  }

  return {
    ...baseResult(),
    valid: true,
    warnings,
    nights: totalNights,
    weekdayNights,
    weekendNights,
    subtotal,
    discountRate,
    discountAmount,
    total,
    estimatedPrepay,
    depositTotal,
    specialPeriodDetected: affectedIds.size > 0,
    affectedCottageIds: Array.from(affectedIds),
    specialPeriodUrl: HOLIDAY_PRICES_PATH,
  };
}
