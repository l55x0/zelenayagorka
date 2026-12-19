import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";

import { ServicePhotoGallery } from "@/components/services/ServicePhotoGallery";
import { ServiceSeasonBadge } from "@/components/services/ServiceGrid";
import { buttonVariants } from "@/components/ui/Button";
import { getServiceBySlug, services } from "@/lib/data/services";
import {
  formatServiceMoney,
  getServiceDescription,
  getServiceRateRows,
  getServiceSeasonLabel,
} from "@/lib/service-presentation";
import { cn } from "@/lib/cn";
import type { Service } from "@/types";

const serviceFormatLabels: Record<Service["unit"], string> = {
  hour: "Почасово",
  day: "Посуточно",
  "package-10h": "Аренда на 10 часов",
  request: "По запросу",
};

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: "Услуга не найдена" };
  }

  return {
    title: service.name,
    description: getServiceDescription(service),
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const minimum = service.minimum === "—" ? "Уточняется" : service.minimum;
  const deposit =
    service.deposit === 0
      ? "Не взимается"
      : service.deposit === null
        ? "Уточняется"
        : formatServiceMoney(service.deposit);
  const pricingRows = [
    ...getServiceRateRows(service),
    { label: "Минимальный заказ", value: minimum },
    { label: "Предоплата", value: service.prepayment },
    { label: "Залог", value: deposit },
  ];
  const characteristics = [
    { label: "Сезонность", value: getServiceSeasonLabel(service.season) },
    { label: "Формат", value: serviceFormatLabels[service.unit] },
    { label: "Минимальный заказ", value: minimum },
    { label: "Доступность", value: service.isAvailableForBooking ? "Доступно" : "Недоступно" },
  ];

  return (
    <div className="load-reveal-group mx-auto max-w-7xl px-4 py-8 sm:py-12">
      <Link
        href="/services"
        className="text-brand-deep dark:text-brand-light inline-flex min-h-11 items-center gap-2 text-sm font-semibold"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Все услуги
      </Link>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-display text-brand-deep dark:text-sand text-3xl font-bold tracking-tight sm:text-4xl">
            {service.name}
          </h1>
          <ServiceSeasonBadge season={service.season} className="shrink-0" />
        </div>
        <p className="text-bark-soft dark:text-sand/80 mt-4 max-w-5xl leading-relaxed">
          {getServiceDescription(service)}
        </p>
      </header>

      <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(20rem,1fr)] lg:items-start">
        <div className="min-w-0">
          <ServicePhotoGallery
            serviceName={service.name}
            heroImage={service.images.hero}
            gallery={service.images.gallery}
          />
        </div>

        <div className="space-y-8">
          <section aria-labelledby="service-pricing-heading">
            <h2
              id="service-pricing-heading"
              className="font-display text-bark dark:text-sand text-xl font-bold"
            >
              Стоимость и условия
            </h2>
            <div className="border-line-light bg-surface dark:border-line-dark dark:bg-dark-card mt-4 rounded-2xl border p-5 sm:p-6">
              <dl className="grid gap-4 sm:grid-cols-2">
                {pricingRows.map(({ label, value }) => (
                  <div key={label}>
                    <dt className="text-bark-soft dark:text-sand/70 text-sm">{label}</dt>
                    <dd className="text-bark dark:text-sand mt-1 font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-bark-soft dark:text-sand/70 border-line-light dark:border-line-dark mt-5 border-t pt-4 text-sm leading-relaxed">
                Стоимость и условия предварительные. Итоговую стоимость и возможность заказа
                подтвердит менеджер.
              </p>
            </div>
          </section>

          <section aria-labelledby="service-characteristics-heading" data-service-characteristics>
            <h2
              id="service-characteristics-heading"
              className="font-display text-bark dark:text-sand text-xl font-bold"
            >
              Характеристики
            </h2>
            <dl className="mt-4 grid grid-cols-2 gap-3">
              {characteristics.map(({ label, value }) => (
                <div
                  key={label}
                  className="border-line-light bg-surface dark:border-line-dark dark:bg-dark-card rounded-xl border p-4"
                >
                  <dt className="text-bark-soft dark:text-sand/70 text-sm">{label}</dt>
                  <dd className="text-bark dark:text-sand mt-1 font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section
            aria-labelledby="service-booking-heading"
            className="bg-sand-warm dark:bg-dark-card/50 rounded-2xl p-5 sm:p-7"
          >
            <h2
              id="service-booking-heading"
              className="font-display text-bark dark:text-sand text-xl font-bold"
            >
              Уточнить условия
            </h2>
            <p className="text-bark-soft dark:text-sand/80 mt-2 max-w-2xl leading-relaxed">
              Оставьте заявку, чтобы обсудить услугу вместе с проживанием в коттедже.
            </p>
            <Link
              href={`/booking?object=${service.slug}`}
              className={cn(buttonVariants({ size: "h12" }), "mt-5 w-full sm:w-auto")}
            >
              Забронировать вместе с коттеджем
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
