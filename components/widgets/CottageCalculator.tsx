"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Cake, Info, TriangleAlert } from "lucide-react";
import { Checkbox } from "@/components/ui/Checkbox";
import { DateField } from "@/components/widgets/DateField";
import { cottages } from "@/lib/data/cottages";
import { calculatePreliminaryPrice } from "@/lib/pricing";
import { getTomorrowYekaterinburg, addUtcDays, parseDateISO, formatDateISO } from "@/lib/dates";
import { HOLIDAY_PRICES_PATH } from "@/lib/data/holiday-prices";
import { cn } from "@/lib/cn";
import type { CalculatorInput } from "@/types";

export type CottageCalculatorProps = {
  initialCottageId?: string;
  variant?: "section" | "sidebar";
};

function formatMoney(value: number): string {
  const abs = Math.abs(value);
  const grouped = abs.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
  return `${value < 0 ? "\u2212" : ""}${grouped}\u00A0\u20BD`;
}

export function CottageCalculator({
  initialCottageId,
  variant = "section",
}: CottageCalculatorProps) {
  const tomorrow = useMemo(() => getTomorrowYekaterinburg(), []);
  const dayAfter = useMemo(() => {
    const d = parseDateISO(tomorrow);
    return d ? formatDateISO(addUtcDays(d, 1)) : tomorrow;
  }, [tomorrow]);

  const [cottageIds, setCottageIds] = useState<string[]>(
    initialCottageId ? [initialCottageId] : [],
  );
  const [checkIn, setCheckIn] = useState(tomorrow);
  const [checkOut, setCheckOut] = useState(dayAfter);
  const [birthday, setBirthday] = useState(false);

  useEffect(() => {
    if (initialCottageId) {
      setCottageIds([initialCottageId]);
    }
  }, [initialCottageId]);

  const toggleCottage = useCallback((id: string) => {
    setCottageIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const handleCheckInChange = useCallback(
    (value: string) => {
      setCheckIn(value);
      const inDate = parseDateISO(value);
      const outDate = parseDateISO(checkOut);
      if (inDate && outDate && outDate.getTime() <= inDate.getTime()) {
        setCheckOut(formatDateISO(addUtcDays(inDate, 1)));
      }
    },
    [checkOut],
  );

  const handleCheckOutChange = useCallback((value: string) => {
    setCheckOut(value);
  }, []);

  const input: CalculatorInput = useMemo(
    () => ({ cottageIds, checkIn, checkOut, birthday }),
    [cottageIds, checkIn, checkOut, birthday],
  );

  const result = useMemo(() => calculatePreliminaryPrice(input), [input]);
  const resultKey = JSON.stringify([[...cottageIds].sort(), checkIn, checkOut, birthday]);

  const isSidebar = variant === "sidebar";

  return (
    <section
      aria-labelledby="calculator-heading"
      className={cn(
        "border-line-light dark:border-line-dark overflow-hidden rounded-3xl border",
        isSidebar ? "bg-surface dark:bg-dark-card p-5" : "bg-surface dark:bg-dark-card shadow-sm",
      )}
    >
      <header
        className={cn(
          "border-line-light dark:border-line-dark border-b",
          isSidebar ? "pb-5" : "bg-sand-warm dark:bg-dark-bg/60 px-5 py-6 sm:px-8 sm:py-7",
        )}
      >
        <p className="text-brand-dark dark:text-brand-light text-xs font-bold tracking-[0.16em] uppercase">
          Расчёт проживания
        </p>
        <h2
          id="calculator-heading"
          className="font-display text-brand-deep dark:text-sand mt-2 text-2xl font-bold tracking-tight sm:text-3xl"
        >
          Предварительный расчёт
        </h2>
        <p className="text-bark-soft dark:text-sand/75 mt-2 text-sm leading-relaxed">
          Выберите коттедж и даты — стоимость обновится автоматически.
        </p>
      </header>

      <div
        className={cn(
          isSidebar
            ? "pt-5"
            : "grid gap-6 p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.85fr)]",
        )}
      >
        <div className="min-w-0">
          {/* Cottage selection */}
          <fieldset>
            <legend className="text-bark-soft dark:text-sand/80 mb-2 text-sm font-medium">
              Выберите коттедж(и)
            </legend>
            <div
              className={cn(
                "grid min-w-0 gap-2",
                isSidebar ? "grid-cols-2 lg:grid-cols-1" : "grid-cols-2 md:grid-cols-2",
              )}
            >
              {cottages.map((cottage) => {
                const selected = cottageIds.includes(cottage.id);
                return (
                  <Checkbox
                    key={cottage.id}
                    checked={selected}
                    onChange={() => toggleCottage(cottage.id)}
                    className={cn(
                      "min-h-11 min-w-0 items-center gap-2 rounded-xl border px-3 py-2 text-sm transition motion-reduce:transition-none",
                      selected
                        ? "border-brand bg-brand/10 text-brand-dark dark:border-brand-light dark:bg-brand/20 dark:text-brand-light"
                        : "border-line-light text-bark-soft hover:border-brand/40 dark:border-line-dark dark:text-sand/70 dark:hover:border-brand-light/40",
                    )}
                    label={<span className="min-w-0 truncate">{cottage.name}</span>}
                  />
                );
              })}
            </div>
          </fieldset>

          {/* Dates */}
          <div
            className={cn(
              "mt-4 grid gap-3",
              isSidebar ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2",
            )}
          >
            <DateField
              label="Заезд"
              name="checkIn"
              value={checkIn}
              min={tomorrow}
              align={isSidebar ? "end" : "start"}
              onChange={handleCheckInChange}
            />
            <DateField
              label="Выезд"
              name="checkOut"
              value={checkOut}
              min={checkIn}
              align={isSidebar ? "end" : "start"}
              onChange={handleCheckOutChange}
            />
          </div>

          {/* Birthday */}
          <Checkbox
            className="mt-3 items-center gap-2 text-sm"
            checked={birthday}
            onChange={(event) => setBirthday(event.target.checked)}
            label={
              <span className="flex items-center gap-2">
                <Cake className="text-bark-soft dark:text-sand/70 size-4" aria-hidden="true" />
                <span>День рождения</span>
              </span>
            }
          />
        </div>

        {/* Result */}
        <div
          className={cn(
            "mt-5 min-w-0 rounded-2xl",
            isSidebar
              ? ""
              : "border-line-light bg-sand-warm dark:border-line-dark dark:bg-dark-bg/50 border p-5 sm:p-6 lg:mt-0",
          )}
        >
          <p className="text-bark dark:text-sand text-sm font-semibold">Ваш расчёт</p>
          <div
            key={resultKey}
            aria-live="polite"
            aria-atomic="true"
            className="calculator-result-update space-y-3"
          >
            {result.errors.length > 0 && (
              <div className="calculator-result-row space-y-1">
                {result.errors.map((error, i) => (
                  <p key={i} className="text-sm text-red-600 dark:text-red-400">
                    {error}
                  </p>
                ))}
              </div>
            )}

            {cottageIds.length === 0 && (
              <p className="calculator-result-row text-bark-soft dark:text-sand/70 text-sm">
                Выберите коттедж, чтобы увидеть предварительный расчёт стоимости.
              </p>
            )}

            {result.valid && result.subtotal !== null && result.subtotal > 0 && (
              <>
                {/* Nights breakdown */}
                <div className="calculator-result-row text-bark-soft dark:text-sand/70 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  <span>
                    Ночей: <strong className="text-bark dark:text-sand">{result.nights}</strong>
                  </span>
                  {result.weekdayNights > 0 && (
                    <span>
                      Будни:{" "}
                      <strong className="text-bark dark:text-sand">{result.weekdayNights}</strong>
                    </span>
                  )}
                  {result.weekendNights > 0 && (
                    <span>
                      Выходные:{" "}
                      <strong className="text-bark dark:text-sand">{result.weekendNights}</strong>
                    </span>
                  )}
                </div>

                {/* Subtotal */}
                <div className="calculator-result-row text-bark-soft dark:text-sand/70 flex items-center justify-between text-sm">
                  <span>Базовая стоимость</span>
                  <span>{formatMoney(result.subtotal)}</span>
                </div>

                {/* Discount */}
                {result.discountRate > 0 && result.discountAmount !== null && (
                  <div className="calculator-result-row flex items-center justify-between text-sm">
                    <span className="text-bark-soft dark:text-sand/70">
                      Скидка
                      <span className="bg-brand/15 text-brand-dark dark:bg-brand/25 dark:text-brand-light ml-1.5 inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold">
                        {Math.round(result.discountRate * 100)}%
                      </span>
                    </span>
                    <span className="text-brand-dark dark:text-brand-light">
                      −{formatMoney(result.discountAmount)}
                    </span>
                  </div>
                )}

                {/* Total */}
                {result.total !== null && (
                  <div className="calculator-result-row border-line-light dark:border-line-dark flex items-center justify-between border-t pt-3">
                    <span className="font-display text-bark dark:text-sand text-lg font-bold">
                      Итого
                    </span>
                    <span className="font-display text-brand-deep dark:text-brand-light text-2xl font-extrabold">
                      {formatMoney(result.total)}
                    </span>
                  </div>
                )}

                {/* Prepay */}
                {result.estimatedPrepay !== null && result.estimatedPrepay > 0 && (
                  <div className="calculator-result-row text-bark-soft dark:text-sand/70 flex items-center justify-between text-sm">
                    <span>
                      Предоплата
                      <span className="ml-1 text-xs">(ориентировочно)</span>
                    </span>
                    <span className="font-medium">{formatMoney(result.estimatedPrepay)}</span>
                  </div>
                )}

                {/* Deposit */}
                {result.depositTotal !== null && result.depositTotal > 0 && (
                  <div className="calculator-result-row text-bark-soft dark:text-sand/70 flex items-center justify-between text-sm">
                    <span>Залог</span>
                    <span className="font-medium">{formatMoney(result.depositTotal)}</span>
                  </div>
                )}
              </>
            )}

            {/* Special period warning */}
            {result.specialPeriodDetected && (
              <div className="calculator-result-row border-amber/30 bg-amber-light/10 dark:border-amber/40 dark:bg-amber/10 rounded-xl border p-3">
                <p className="text-amber dark:text-amber-light flex items-start gap-2 text-sm font-medium">
                  <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <span>
                    Внимание! Выбраны даты специального периода. В праздничные периоды цена, скидка
                    и размер предоплаты могут отличаться.
                  </span>
                </p>
                {result.affectedCottageIds.length > 0 && (
                  <p className="text-bark-soft dark:text-sand/70 mt-1 pl-6 text-xs">
                    Спец-тариф может применяться к:{" "}
                    {cottages
                      .filter((c) => result.affectedCottageIds.includes(c.id))
                      .map((c) => c.name)
                      .join(", ")}
                    .
                  </p>
                )}
                <Link
                  href={HOLIDAY_PRICES_PATH}
                  className="text-brand-dark hover:text-brand-deep dark:text-brand-light dark:hover:text-brand-light mt-2 inline-flex items-center gap-1 pl-6 text-sm font-medium underline underline-offset-2"
                >
                  Актуальные праздничные тарифы →
                </Link>
              </div>
            )}
          </div>

          {/* Disclaimer */}
          <p className="text-bark-soft dark:text-sand/60 mt-3 flex items-start gap-1.5 text-xs leading-relaxed">
            <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
            <span>
              Расчёт является предварительным. Итоговую стоимость, предоплату, залог и наличие
              специальных тарифов подтверждает менеджер.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
