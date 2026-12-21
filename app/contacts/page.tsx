import type { Metadata } from "next";
import Image from "next/image";
import { Download, ExternalLink, MapPin, Phone } from "lucide-react";

import { ContactActions } from "@/components/layout/ContactActions";
import { buttonVariants } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { BrandPhotoPanel } from "@/components/widgets/BrandPhotoPanel";
import { CopyableAddress } from "@/components/widgets/CopyableAddress";
import { ratingLinks } from "@/lib/data/ratings";
import { site } from "@/lib/data/site";
import { cn } from "@/lib/cn";
import { assetPath } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Контакты",
  description:
    "Контакты и схема проезда в клуб загородного отдыха «Зелёная Горка» у озера Таватуй.",
};

const confirmedReviewLinks = ratingLinks.filter((rating) => rating.url.startsWith("https://"));
const hasMapLink = site.mapUrl.startsWith("https://");
const hasRouteLink = site.routeUrl.startsWith("https://");

function MapAction({ href, label }: { href: string; label: string }) {
  return href.startsWith("https://") ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonVariants({ variant: "secondary", size: "default" })}
    >
      {label}
      <ExternalLink className="size-4" aria-hidden="true" />
    </a>
  ) : (
    <button
      type="button"
      disabled
      title="Ссылка появится после подтверждения координат клуба"
      className={buttonVariants({ variant: "secondary", size: "default" })}
    >
      {label}
    </button>
  );
}

export default function ContactsPage() {
  return (
    <main className="bg-sand-warm dark:bg-dark-bg relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-brand/10 dark:bg-brand/5 pointer-events-none absolute -top-40 -right-40 -z-10 size-[34rem] rounded-full blur-3xl"
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14 lg:py-16">
        <div className="grid min-h-[62vh] items-center gap-9 lg:grid-cols-2 lg:gap-16">
          <BrandPhotoPanel marker="ТАВАТУЙ" caption="Путь к отдыху начинается с одного звонка" />

          <div
            data-testid="contacts-hero-copy"
            className="order-1 mx-auto w-full max-w-xl lg:order-2"
          >
            <p className="text-brand-dark dark:text-brand-light border-brand/20 bg-brand/10 inline-flex min-h-9 items-center gap-2 rounded-full border px-3 text-xs font-bold tracking-[0.12em] uppercase">
              <span className="bg-brand size-2 rounded-full" aria-hidden="true" />
              На связи и рядом
            </p>
            <h1 className="font-display text-bark dark:text-sand mt-5 text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Контакты
              <br className="hidden sm:block" /> и схема проезда
            </h1>
            <p className="text-bark-soft dark:text-sand/80 mt-5 max-w-lg text-base leading-7 sm:text-lg sm:leading-8">
              Поможем спланировать поездку и ответим на вопросы. Точные координаты и онлайн-маршрут
              уточняются — перед выездом свяжитесь с менеджером.
            </p>

            <section
              id="contact-channels"
              aria-labelledby="contact-channels-heading"
              className="mt-8 scroll-mt-24"
            >
              <h2
                id="contact-channels-heading"
                className="font-display text-bark dark:text-sand mb-4 text-2xl font-bold"
              >
                Связаться с нами
              </h2>
              <ContactActions />
              <div className="border-line-light dark:border-line-dark mt-6 grid gap-x-5 gap-y-2 border-t pt-5 sm:grid-cols-2">
                {site.phones.map((phone) => (
                  <a
                    key={phone.dial}
                    href={`tel:${phone.dial}`}
                    className="text-bark-soft dark:text-sand/75 hover:text-brand-deep dark:hover:text-brand-light inline-flex min-h-11 min-w-0 items-center gap-2 text-sm font-medium transition motion-reduce:transition-none"
                  >
                    <Phone
                      className="text-brand-dark dark:text-brand-light size-4 shrink-0"
                      aria-hidden="true"
                    />
                    {phone.display}
                  </a>
                ))}
              </div>
            </section>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-[minmax(0,1.2fr)_minmax(20rem,0.8fr)] lg:items-start">
          <section id="scheme" aria-labelledby="scheme-heading" className="scroll-mt-24">
            <div className="mb-4 flex items-center gap-3">
              <span className="bg-brand/10 text-brand-dark dark:text-brand-light grid size-11 shrink-0 place-items-center rounded-2xl">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <h2
                id="scheme-heading"
                className="font-display text-bark dark:text-sand text-2xl font-bold"
              >
                Схема проезда
              </h2>
            </div>
            <Card className="overflow-hidden !p-0">
              <div className="bg-sand-warm dark:bg-dark-bg overflow-hidden">
                <Image
                  src={assetPath("/images/map/map-scheme.webp")}
                  alt="Схема расположения базы отдыха «Зелёная Горка» у озера Таватуй"
                  width={1110}
                  height={638}
                  sizes="(min-width: 1280px) 700px, (min-width: 1024px) calc((100vw - 4rem) * 0.58), calc(100vw - 2rem)"
                  loading="eager"
                  className="block h-auto w-full"
                />
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-bark-soft dark:text-sand/80 leading-relaxed">
                  Схема помогает сориентироваться в районе озера Таватуй. Точные координаты и
                  маршрут требуют подтверждения.
                </p>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={assetPath("/images/map/map-scheme.webp")}
                    download="shema-proezda-zelenaya-gorka.webp"
                    className={buttonVariants({ size: "default" })}
                  >
                    <Download className="size-4" aria-hidden="true" />
                    Скачать схему
                  </a>
                  <MapAction href={site.mapUrl} label="Открыть в Яндекс.Картах" />
                  <MapAction href={site.routeUrl} label="Построить маршрут" />
                </div>
                {!hasMapLink || !hasRouteLink ? (
                  <p className="text-bark-soft dark:text-sand/70 mt-3 text-sm">
                    Ссылки на карту и маршрут появятся после подтверждения координат.
                  </p>
                ) : null}
              </div>
            </Card>
          </section>

          <div className="space-y-8">
            <section
              id="club-address"
              aria-labelledby="club-address-heading"
              className="scroll-mt-24"
            >
              <h2
                id="club-address-heading"
                className="font-display text-bark dark:text-sand mb-4 text-2xl font-bold"
              >
                Адрес клуба
              </h2>
              <Card className="overflow-hidden !p-0">
                <CopyableAddress address={site.address.club} />
              </Card>
            </section>

            <section id="reviews" aria-labelledby="reviews-heading" className="scroll-mt-24">
              <h2
                id="reviews-heading"
                className="font-display text-bark dark:text-sand mb-4 text-2xl font-bold"
              >
                Отзывы и площадки
              </h2>
              <Card className="p-5 sm:p-6">
                {confirmedReviewLinks.length > 0 ? (
                  <div className="flex flex-wrap gap-3">
                    {confirmedReviewLinks.map((rating) => (
                      <a
                        key={rating.id}
                        href={rating.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={rating.ariaLabel}
                        className={cn(buttonVariants({ variant: "secondary" }), "min-h-11")}
                      >
                        {rating.label}
                        <ExternalLink className="size-4" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="text-bark-soft dark:text-sand/75 leading-relaxed">
                    Ссылки на страницы клуба и отзывы будут добавлены после подтверждения.
                  </p>
                )}
              </Card>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
