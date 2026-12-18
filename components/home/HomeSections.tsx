import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

import { RevealOnLoad } from "@/components/home/RevealOnLoad";
import { Card } from "@/components/ui/Card";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { cottages } from "@/lib/data/cottages";
import { ratingLinks } from "@/lib/data/ratings";
import { site } from "@/lib/data/site";

export function RatingCard() {
  const confirmedLinks = ratingLinks.filter((rating) => /^https:\/\//.test(rating.url));

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:py-16" aria-labelledby="reviews-title">
      <RevealOnLoad>
        <Card className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2
              id="reviews-title"
              className="font-display text-bark dark:text-sand text-xl font-bold sm:text-2xl"
            >
              Отзывы и оценки на площадках
            </h2>
            <p className="text-bark-soft dark:text-sand/75 mt-2 text-sm">
              {confirmedLinks.length
                ? "Читайте отзывы гостей на площадках."
                : "Ссылки на площадки появятся после подтверждения данных."}
            </p>
          </div>
          {confirmedLinks.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {confirmedLinks.map((rating) => (
                <a
                  key={rating.id}
                  href={rating.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={rating.ariaLabel}
                  className="border-line-light text-brand-deep hover:border-brand/50 dark:border-line-dark dark:text-brand-light min-h-11 rounded-xl border px-4 py-2 text-sm font-semibold"
                >
                  {rating.label}
                </a>
              ))}
            </div>
          ) : null}
        </Card>
      </RevealOnLoad>
    </section>
  );
}

export function CottageGrid({
  eagerFirstImage = false,
  showTitle = true,
}: {
  eagerFirstImage?: boolean;
  showTitle?: boolean;
}) {
  const formatPrice = new Intl.NumberFormat("ru-RU");

  return (
    <section
      id="cottages"
      aria-label={showTitle ? undefined : "Список коттеджей"}
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:py-20"
    >
      {showTitle ? (
        <RevealOnLoad>
          <SectionTitle
            title="Коттеджи"
            subtitle="Выберите размещение и посмотрите подробности о каждом коттедже."
          />
        </RevealOnLoad>
      ) : null}
      <div
        className={
          showTitle
            ? "mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4"
            : "grid gap-5 md:grid-cols-2 lg:grid-cols-4"
        }
      >
        {cottages.map((cottage, index) => (
          <RevealOnLoad key={cottage.id} delay={index * 80} className="h-full">
            <Card className="h-full overflow-hidden !p-0">
              <Link
                href={`/cottages/${cottage.slug}`}
                className="group focus-visible:outline-brand block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <div className="bg-sand-warm dark:bg-dark-bg relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={`/images/cottages/${cottage.slug}/exterior-1.webp`}
                    alt={`Внешний вид: ${cottage.name}`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                    loading={eagerFirstImage && index === 0 ? "eager" : "lazy"}
                    className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
                <div className="flex min-h-60 flex-col p-5">
                  <h3 className="text-bark dark:text-sand font-display text-lg font-bold">
                    {cottage.name}
                  </h3>
                  <p className="text-bark-soft dark:text-sand/75 mt-2 min-h-10 text-sm">
                    {cottage.areaSqM || cottage.maxGuests
                      ? [
                          cottage.areaSqM ? `${cottage.areaSqM} м²` : null,
                          cottage.maxGuests ? `до ${cottage.maxGuests} гостей` : null,
                        ]
                          .filter(Boolean)
                          .join(" · ")
                      : "Характеристики уточняются"}
                  </p>
                  <p className="text-brand-deep dark:text-brand-light mt-4 font-semibold">
                    от {formatPrice.format(Math.min(cottage.weekdayPrice, cottage.weekendPrice))} ₽
                  </p>
                  <span className="text-brand-deep dark:text-brand-light mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                    Подробнее <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Card>
          </RevealOnLoad>
        ))}
      </div>
    </section>
  );
}

export function HomeCallToAction() {
  return (
    <section className="bg-brand-deep dark:bg-dark-card text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 sm:py-16 md:flex-row md:items-center md:justify-between">
        <RevealOnLoad className="flex-1">
          <div>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Устали от городской суеты?
            </h2>
            <p className="mt-2 max-w-xl text-white/80">
              Свяжитесь с нами, чтобы уточнить доступность и условия отдыха.
            </p>
          </div>
        </RevealOnLoad>
        <RevealOnLoad delay={140}>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/booking"
              className="btn-lift font-display text-brand-deep hover:bg-sand inline-flex min-h-12 items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Оставить заявку
            </Link>
            <a
              href={site.maxUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display inline-flex min-h-12 items-center justify-center rounded-xl border border-white/50 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Написать в MAX
            </a>
            <a
              href={`tel:${site.phones[0].dial}`}
              className="font-display inline-flex min-h-12 items-center justify-center rounded-xl border border-white/50 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Позвонить
            </a>
          </div>
        </RevealOnLoad>
      </div>
    </section>
  );
}

export function MapSection() {
  return (
    <section
      id="location"
      className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-center"
    >
      <RevealOnLoad>
        <div>
          <SectionTitle title="Как нас найти" />
          <address className="text-bark-soft dark:text-sand/80 mt-5 flex items-start gap-3 leading-relaxed not-italic">
            <MapPin
              className="text-brand-dark dark:text-brand-light mt-1 size-5 shrink-0"
              aria-hidden="true"
            />
            <span>{site.address.club}</span>
          </address>
          <Link
            href="/contacts"
            className="text-brand-deep dark:text-brand-light mt-5 inline-flex min-h-11 items-center gap-2 font-semibold"
          >
            Контакты и схема проезда <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </RevealOnLoad>
      <RevealOnLoad delay={140}>
        <div className="border-line-light bg-sand-warm dark:border-line-dark dark:bg-dark-card relative grid min-h-64 overflow-hidden rounded-2xl border p-6 sm:min-h-80">
          <div aria-hidden="true" className="absolute inset-0 opacity-40 dark:opacity-25">
            <div className="dark:border-brand/30 absolute top-1/3 -left-10 h-24 w-[120%] rotate-[-12deg] rounded-full border-8 border-white/70" />
            <div className="dark:border-brand/30 absolute top-1/2 -left-10 h-24 w-[120%] rotate-[12deg] rounded-full border-8 border-white/70" />
            <div className="dark:border-brand/30 absolute top-0 left-1/3 h-full w-20 rotate-12 border-x-8 border-white/70" />
          </div>
          <div className="bg-surface/90 dark:bg-dark-bg/90 relative m-auto max-w-sm rounded-2xl p-5 text-center shadow-sm">
            <MapPin
              className="text-brand-dark dark:text-brand-light mx-auto size-8"
              aria-hidden="true"
            />
            <p className="text-bark dark:text-sand font-display mt-2 font-semibold">
              Озеро Таватуй
            </p>
            <p className="text-bark-soft dark:text-sand/75 mt-1 text-sm">
              Точная точка и схема маршрута будут добавлены после подтверждения координат.
            </p>
          </div>
        </div>
      </RevealOnLoad>
    </section>
  );
}
