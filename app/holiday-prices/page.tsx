import type { Metadata } from "next";
import { CalendarDays, Info } from "lucide-react";

import { ContactActions } from "@/components/layout/ContactActions";
import { InfoPageLayout } from "@/components/layout/InfoPageLayout";
import { Card } from "@/components/ui/Card";
import { cottages } from "@/lib/data/cottages";
import { getEffectiveSpecialPeriods } from "@/lib/data/holiday-prices";
import { formatServiceMoney } from "@/lib/service-presentation";
import type { SpecialCottageOffer, SpecialPeriod } from "@/types";

export const metadata: Metadata = {
  title: "Праздничные тарифы",
  description:
    "Актуальные специальные тарифы на проживание в «Зелёной Горке» уточняйте у менеджера.",
};

const sections = [
  { id: "special-periods", title: "Специальные периоды" },
  { id: "base-rates", title: "Базовые тарифы" },
  { id: "confirm-prices", title: "Уточнить стоимость" },
] as const;

const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true";
const isProduction = process.env.NODE_ENV === "production" && !isDemoMode;
const specialPeriods = getEffectiveSpecialPeriods(isProduction);
const hasMockPeriods = specialPeriods.some((period) => period.isMock);
const dateFormat = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function formatDate(date: string): string {
  return dateFormat.format(new Date(`${date}T00:00:00Z`));
}

function applyIncrease(price: number, percent: number): number {
  return Math.round(price * (1 + percent / 100));
}

type DisplayCottageOffer = SpecialCottageOffer & {
  cottageName: string;
  weekdayBasePrice?: number;
  weekendBasePrice?: number;
};

function getDisplayCottageOffers(period: SpecialPeriod): DisplayCottageOffer[] {
  const sharedTerms: Omit<SpecialCottageOffer, "cottageId"> = {
    fixedDailyPrice: period.fixedNightlyPrice,
    weekdayPrice: period.weekdayPrice,
    weekendPrice: period.weekendPrice,
    priceIncreasePercent: period.priceIncreasePercent,
    minNights: period.minNights,
    disableDiscount: period.disableDiscount,
    prepayPercent: period.prepayPercent,
    prepayNonRefundable: period.prepayNonRefundable,
  };
  const cottageIds = period.cottageIds.length > 0 ? period.cottageIds : ["all"];
  const offers = period.cottageOffers?.length
    ? period.cottageOffers
    : cottageIds.map((cottageId) => ({ cottageId }));

  return offers.map((offer) => {
    const cottage = cottages.find((item) => item.id === offer.cottageId);
    return {
      ...sharedTerms,
      ...offer,
      cottageName:
        cottage?.name ?? (offer.cottageId === "all" ? "Все коттеджи" : "Коттедж уточняется"),
      weekdayBasePrice: cottage?.weekdayPrice,
      weekendBasePrice: cottage?.weekendPrice,
    };
  });
}

export default function HolidayPricesPage() {
  return (
    <InfoPageLayout
      eyebrow="Планирование отдыха"
      title="Праздничные тарифы"
      description="Специальные периоды могут менять стоимость проживания, размер скидки и предоплаты. Итоговые цены и доступность подтвердит менеджер."
      sections={sections}
      showTableOfContents={false}
    >
      <section
        id="special-periods"
        aria-labelledby="special-periods-heading"
        className="scroll-mt-24"
      >
        <h2
          id="special-periods-heading"
          className="font-display text-bark dark:text-sand mb-4 text-2xl font-bold"
        >
          Специальные периоды
        </h2>

        {hasMockPeriods ? (
          <div className="border-amber/30 bg-amber-light/10 dark:border-amber/40 dark:bg-amber/10 mb-4 flex items-start gap-3 rounded-2xl border p-4">
            <Info
              className="text-amber dark:text-amber-light mt-0.5 size-5 shrink-0"
              aria-hidden="true"
            />
            <p className="text-bark dark:text-sand text-sm leading-relaxed">
              Тестовые периоды для разработки — не публичные тарифы и не применяются в production.
              Актуальные праздничные цены уточняйте у менеджера.
            </p>
          </div>
        ) : null}

        {specialPeriods.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {specialPeriods.map((period) => {
              const offers = getDisplayCottageOffers(period);
              const hasPrice = offers.some(
                (offer) =>
                  offer.fixedDailyPrice !== undefined ||
                  offer.weekdayPrice !== undefined ||
                  offer.weekendPrice !== undefined ||
                  (offer.priceIncreasePercent !== undefined &&
                    (offer.weekdayBasePrice !== undefined || offer.weekendBasePrice !== undefined)),
              );

              return (
                <Card
                  key={period.id}
                  className="border-brand/30 bg-brand/5 dark:border-brand-light/30 dark:bg-brand-light/5 p-5 sm:p-6"
                >
                  <div className="flex items-start gap-3">
                    <CalendarDays
                      className="text-brand-dark dark:text-brand-light mt-0.5 size-5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-bark dark:text-sand font-display text-lg font-bold">
                        {period.title}
                      </h3>
                      <p className="text-bark-soft dark:text-sand/75 mt-1 text-sm">
                        {formatDate(period.startDate)} — {formatDate(period.endDate)}
                      </p>
                    </div>
                  </div>
                  {period.description ? (
                    <p className="text-bark-soft dark:text-sand/80 mt-4 text-sm leading-relaxed">
                      {period.description}
                    </p>
                  ) : null}

                  <div className="mt-4 space-y-3">
                    {offers.map((offer) => {
                      const weekdayPrice =
                        offer.weekdayPrice ??
                        (offer.weekdayBasePrice !== undefined &&
                        offer.priceIncreasePercent !== undefined
                          ? applyIncrease(offer.weekdayBasePrice, offer.priceIncreasePercent)
                          : undefined);
                      const weekendPrice =
                        offer.weekendPrice ??
                        (offer.weekendBasePrice !== undefined &&
                        offer.priceIncreasePercent !== undefined
                          ? applyIncrease(offer.weekendBasePrice, offer.priceIncreasePercent)
                          : undefined);
                      const hasConditions =
                        offer.minNights !== undefined ||
                        offer.prepayPercent !== undefined ||
                        offer.disableDiscount;

                      return (
                        <article
                          key={offer.cottageId}
                          className="border-line-light dark:border-line-dark dark:bg-dark-card/60 rounded-xl border bg-white/60 p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="text-bark dark:text-sand font-display font-semibold">
                              {offer.cottageName}
                            </h4>
                            {offer.priceIncreasePercent !== undefined ? (
                              <span className="bg-brand-dark dark:bg-brand-light inline-flex min-h-8 items-center rounded-full px-3 py-1 text-xs font-bold text-white dark:text-[#14210B]">
                                +{offer.priceIncreasePercent}% к базовым тарифам
                              </span>
                            ) : null}
                          </div>

                          {hasConditions ? (
                            <div className="mt-3 flex flex-wrap gap-2">
                              {offer.minNights !== undefined ? (
                                <span className="border-brand/20 bg-brand/10 text-brand-deep dark:border-brand-light/20 dark:bg-brand-light/10 dark:text-brand-light inline-flex min-h-9 items-center rounded-full border px-3 py-1.5 text-xs font-semibold">
                                  Минимум {offer.minNights} ночей
                                </span>
                              ) : null}
                              {offer.prepayPercent !== undefined ? (
                                <span className="border-amber/30 bg-amber-light/20 text-bark dark:border-amber-light/30 dark:bg-amber/10 dark:text-sand inline-flex min-h-9 items-center rounded-full border px-3 py-1.5 text-xs font-semibold">
                                  Предоплата {offer.prepayPercent}%
                                  {offer.prepayNonRefundable ? " · невозвратная" : ""}
                                </span>
                              ) : null}
                              {offer.disableDiscount ? (
                                <span className="border-line-light bg-surface text-bark-soft dark:border-line-dark dark:bg-dark-bg dark:text-sand/80 inline-flex min-h-9 items-center rounded-full border px-3 py-1.5 text-xs font-semibold">
                                  Скидка не применяется
                                </span>
                              ) : null}
                            </div>
                          ) : null}

                          {offer.fixedDailyPrice !== undefined ? (
                            <dl className="mt-3">
                              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                                <dt className="text-bark-soft dark:text-sand/70 text-sm">
                                  Спеццена за сутки
                                </dt>
                                <dd className="text-brand-deep dark:text-brand-light min-w-0 text-right text-base font-bold break-words">
                                  {formatServiceMoney(offer.fixedDailyPrice)}
                                </dd>
                              </div>
                            </dl>
                          ) : null}

                          {weekdayPrice !== undefined || weekendPrice !== undefined ? (
                            <dl className="mt-3 space-y-2">
                              {weekdayPrice !== undefined ? (
                                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                                  <dt className="text-bark-soft dark:text-sand/70 text-sm">
                                    Будни
                                  </dt>
                                  <dd className="text-brand-deep dark:text-brand-light min-w-0 text-right text-base font-bold break-words">
                                    {formatServiceMoney(weekdayPrice)} / сутки
                                  </dd>
                                </div>
                              ) : null}
                              {weekendPrice !== undefined ? (
                                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                                  <dt className="text-bark-soft dark:text-sand/70 text-sm">
                                    Выходные
                                  </dt>
                                  <dd className="text-brand-deep dark:text-brand-light min-w-0 text-right text-base font-bold break-words">
                                    {formatServiceMoney(weekendPrice)} / сутки
                                  </dd>
                                </div>
                              ) : null}
                            </dl>
                          ) : null}
                        </article>
                      );
                    })}
                  </div>

                  {!hasPrice ? (
                    <p className="text-bark-soft dark:text-sand/70 mt-4 text-sm">
                      Стоимость и условия периода уточняются у менеджера.
                    </p>
                  ) : null}
                </Card>
              );
            })}
          </div>
        ) : (
          <Card className="border-brand/20 bg-brand/5 dark:bg-brand/10 p-5 sm:p-6">
            <p className="text-bark dark:text-sand font-semibold">
              На данный момент специальных предложений нет. Цены действуют по базовым тарифам.
            </p>
          </Card>
        )}
      </section>

      <section id="base-rates" aria-labelledby="base-rates-heading" className="scroll-mt-24">
        <h2
          id="base-rates-heading"
          className="font-display text-bark dark:text-sand mb-4 text-2xl font-bold"
        >
          Базовые тарифы коттеджей
        </h2>
        <p className="text-bark-soft dark:text-sand/75 mb-4 text-sm leading-relaxed">
          Базовые цены указаны для справки. Итоговую стоимость проживания подтвердит менеджер.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {cottages.map((cottage) => (
            <Card key={cottage.id} className="p-4 sm:p-5">
              <h3 className="text-bark dark:text-sand font-display font-semibold">
                {cottage.name}
              </h3>
              <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-bark-soft dark:text-sand/70">Будни</dt>
                  <dd className="text-bark dark:text-sand mt-1 font-semibold">
                    {formatServiceMoney(cottage.weekdayPrice)} / сутки
                  </dd>
                </div>
                <div>
                  <dt className="text-bark-soft dark:text-sand/70">Выходные</dt>
                  <dd className="text-bark dark:text-sand mt-1 font-semibold">
                    {formatServiceMoney(cottage.weekendPrice)} / сутки
                  </dd>
                </div>
              </dl>
            </Card>
          ))}
        </div>
      </section>

      <section
        id="confirm-prices"
        aria-labelledby="confirm-prices-heading"
        className="scroll-mt-24"
      >
        <h2
          id="confirm-prices-heading"
          className="font-display text-bark dark:text-sand mb-3 text-2xl font-bold"
        >
          Уточнить стоимость
        </h2>
        <p className="text-bark-soft dark:text-sand/80 mb-5 leading-relaxed">
          Свяжитесь с нами, чтобы узнать действующие тарифы и условия на нужные даты.
        </p>
        <ContactActions />
      </section>
    </InfoPageLayout>
  );
}
