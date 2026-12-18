import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, MessageCircle, Phone } from "lucide-react";
import { notFound } from "next/navigation";

import { CottageCalculator } from "@/components/widgets/CottageCalculator";
import { CottageGallery } from "@/components/widgets/CottageGallery";
import { buttonVariants } from "@/components/ui/Button";
import { cottages, getCottageBySlug } from "@/lib/data/cottages";
import { site } from "@/lib/data/site";

const moneyFormat = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 });

function formatMoney(value: number): string {
  return `${moneyFormat.format(value)}\u00a0₽`;
}

function getDescription(cottageDescription: string): string {
  return cottageDescription.startsWith("TODO:")
    ? "Подробное описание коттеджа уточняется. Свяжитесь с нами, чтобы узнать детали."
    : cottageDescription;
}

function getShortDescription(cottageDescription: string): string {
  return cottageDescription.startsWith("TODO:")
    ? "Уютный отдых у озера Таватуй. Подробности проживания и условия уточнит менеджер."
    : cottageDescription;
}

export function generateStaticParams() {
  return cottages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cottage = getCottageBySlug(slug);

  if (!cottage) {
    return { title: "Коттедж не найден" };
  }

  return {
    title: cottage.name,
    description: getDescription(cottage.description),
  };
}

export default async function CottagePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cottage = getCottageBySlug(slug);

  if (!cottage) {
    notFound();
  }

  const shortDescription = getShortDescription(cottage.shortDescription);
  const characteristics = [
    { label: "Площадь", value: cottage.areaSqM ? `${cottage.areaSqM} м²` : "Уточняется" },
    { label: "Гостей", value: cottage.maxGuests ? `до ${cottage.maxGuests}` : "Уточняется" },
    { label: "Спален", value: cottage.bedrooms ?? "Уточняется" },
    { label: "Санузлов", value: cottage.bathrooms ?? "Уточняется" },
  ];
  const hasConfirmedAmenities = cottage.amenities.length > 0;
  const amenities = hasConfirmedAmenities
    ? cottage.amenities
    : [
        "Спальные места",
        "Кухонная зона",
        "Обеденная зона",
        "Санузел",
        "Зона отдыха",
        "Место для хранения вещей",
      ];

  return (
    <div className="load-reveal-group mx-auto max-w-7xl px-4 py-8 sm:py-12">
      <Link
        href="/cottages"
        className="text-brand-deep dark:text-brand-light inline-flex min-h-11 items-center gap-2 text-sm font-semibold"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Все коттеджи
      </Link>

      <header className="mt-6">
        <p className="text-brand-dark dark:text-brand-light mb-2 text-sm font-semibold tracking-wide uppercase">
          Размещение
        </p>
        <h1 className="font-display text-brand-deep dark:text-sand text-3xl font-bold tracking-tight sm:text-4xl">
          {cottage.name}
        </h1>
        <p className="text-bark-soft dark:text-sand/80 mt-4 max-w-3xl leading-relaxed">
          {shortDescription}
        </p>
      </header>

      <div className="mt-7 grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <div className="min-w-0">
          <CottageGallery cottageName={cottage.name} images={cottage.images.gallery} />
        </div>

        <aside className="space-y-6">
          <section
            id="cottage-pricing"
            aria-labelledby="cottage-pricing-heading"
            className="border-line-light bg-surface dark:border-line-dark dark:bg-dark-card rounded-2xl border p-5 sm:p-6"
          >
            <h2
              id="cottage-pricing-heading"
              className="font-display text-bark dark:text-sand text-xl font-bold"
            >
              Стоимость и условия
            </h2>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div className="border-line-light dark:border-line-dark rounded-xl border p-3">
                <dt className="text-bark-soft dark:text-sand/70 text-sm">Будни</dt>
                <dd className="text-brand-deep dark:text-brand-light mt-1 text-lg font-semibold">
                  {formatMoney(cottage.weekdayPrice)}
                </dd>
              </div>
              <div className="border-line-light dark:border-line-dark rounded-xl border p-3">
                <dt className="text-bark-soft dark:text-sand/70 text-sm">Выходные</dt>
                <dd className="text-brand-deep dark:text-brand-light mt-1 text-lg font-semibold">
                  {formatMoney(cottage.weekendPrice)}
                </dd>
              </div>
              <div className="border-line-light dark:border-line-dark rounded-xl border p-3 sm:col-span-2 lg:col-span-1">
                <dt className="text-bark-soft dark:text-sand/70 text-sm">Залог</dt>
                <dd className="text-bark dark:text-sand mt-1 font-semibold">
                  {formatMoney(cottage.deposit)}
                </dd>
              </div>
            </dl>
            <p className="text-bark-soft dark:text-sand/80 mt-4 text-sm leading-relaxed">
              Будни — воскресенье–четверг, выходные — пятница и суббота. Залог вносится при
              заселении и возвращается при соблюдении правил. Точные условия и итоговую стоимость
              подтвердит менеджер.
            </p>
          </section>

          <section
            id="cottage-characteristics"
            aria-labelledby="cottage-characteristics-heading"
            className="border-line-light bg-surface dark:border-line-dark dark:bg-dark-card rounded-2xl border p-5 sm:p-6"
          >
            <h2
              id="cottage-characteristics-heading"
              className="font-display text-bark dark:text-sand text-xl font-bold"
            >
              Характеристики
            </h2>
            <dl className="mt-4 grid grid-cols-2 gap-3">
              {characteristics.map(({ label, value }) => (
                <div
                  key={label}
                  className="border-line-light dark:border-line-dark rounded-xl border p-3"
                >
                  <dt className="text-bark-soft dark:text-sand/70 text-sm">{label}</dt>
                  <dd className="text-bark dark:text-sand mt-1 font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </aside>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <section aria-labelledby="cottage-included-heading" className="lg:col-span-2">
          <h2
            id="cottage-included-heading"
            className="font-display text-bark dark:text-sand text-xl font-bold"
          >
            Что входит
          </h2>
          {hasConfirmedAmenities ? null : (
            <p className="text-bark-soft dark:text-sand/75 mt-2 text-sm leading-relaxed">
              Пример списка для оформления страницы — фактическое оснащение коттеджа уточняется.
            </p>
          )}
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {amenities.map((amenity) => (
              <li
                key={amenity}
                className="border-line-light bg-surface dark:border-line-dark dark:bg-dark-card text-bark dark:text-sand flex min-h-16 items-center gap-3 rounded-xl border px-4 py-3"
              >
                <span className="bg-brand/10 dark:bg-brand-light/15 grid size-9 shrink-0 place-items-center rounded-full">
                  <Check
                    className="text-brand-dark dark:text-brand-light size-4"
                    aria-hidden="true"
                  />
                </span>
                <span className="text-sm font-medium">{amenity}</span>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="cottage-contact"
          aria-labelledby="cottage-contact-heading"
          className="border-line-light bg-sand-warm dark:border-line-dark dark:bg-dark-card rounded-2xl border p-5 sm:p-6 lg:col-span-2"
        >
          <div>
            <h2
              id="cottage-contact-heading"
              className="font-display text-bark dark:text-sand text-xl font-bold"
            >
              Забронировать коттедж
            </h2>
            <p className="text-bark-soft dark:text-sand/80 mt-2 leading-relaxed">
              Оставьте заявку или свяжитесь с нами, чтобы уточнить доступность и условия.
            </p>
            <div className="mt-5 flex flex-wrap justify-start gap-3">
              <Link
                href={`/booking?object=${encodeURIComponent(cottage.slug)}`}
                className={buttonVariants({ variant: "primary" })}
              >
                Забронировать этот коттедж
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <a
                href={`tel:${site.phones[0].dial}`}
                className={buttonVariants({ variant: "secondary" })}
              >
                <Phone className="size-4" aria-hidden="true" />
                Позвонить
              </a>
              <a
                href={site.maxUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ variant: "ghost" })}
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Написать в MAX
              </a>
            </div>
          </div>
        </section>
      </div>

      <Link
        href="/cottages"
        className="text-brand-deep dark:text-brand-light mt-8 inline-flex min-h-11 items-center gap-2 font-semibold"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Другие коттеджи
      </Link>

      <section
        id="cottage-calculator"
        aria-label={`Предварительный расчёт для ${cottage.name}`}
        className="mt-10 w-full"
      >
        <CottageCalculator initialCottageId={cottage.id} variant="section" />
      </section>
    </div>
  );
}
