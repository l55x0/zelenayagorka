import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf, Snowflake, Sun } from "lucide-react";
import type { Service, ServiceSeason } from "@/types";

import { Card } from "@/components/ui/Card";
import { RevealOnLoad } from "@/components/home/RevealOnLoad";
import { services } from "@/lib/data/services";
import {
  getServicePriceSummary,
  getServiceSeasonLabel,
  getServiceShortDescription,
} from "@/lib/service-presentation";
import { cn } from "@/lib/cn";

type SeasonBadgeProps = {
  season: ServiceSeason;
  className?: string;
};

export function ServiceSeasonBadge({ season, className }: SeasonBadgeProps) {
  const Icon = season === "summer" ? Sun : season === "winter" ? Snowflake : Leaf;

  return (
    <span
      className={cn(
        "bg-surface/95 text-brand-deep dark:bg-dark-card/95 dark:text-brand-light inline-flex min-h-8 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold shadow-sm",
        className,
      )}
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {getServiceSeasonLabel(season)}
    </span>
  );
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <RevealOnLoad delay={index * 65} className="h-full">
      <Card className="h-full overflow-hidden !p-0">
        <Link
          href={`/services/${service.slug}`}
          className="group focus-visible:outline-brand block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <div className="bg-sand-warm dark:bg-dark-bg relative aspect-[4/3] overflow-hidden">
            {service.images.hero ? (
              <Image
                src={service.images.hero}
                alt={`Фотография услуги «${service.name}»`}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                loading={index < 3 ? "eager" : "lazy"}
                className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
              />
            ) : (
              <span className="text-bark-soft dark:text-sand/70 grid size-full place-items-center text-sm">
                Фотографии появятся позже
              </span>
            )}
            <ServiceSeasonBadge season={service.season} className="absolute top-3 left-3" />
          </div>
          <div className="flex min-h-60 flex-col p-5">
            <h3 className="text-bark dark:text-sand font-display text-lg font-bold">
              {service.name}
            </h3>
            <p className="text-bark-soft dark:text-sand/75 mt-2 min-h-10 text-sm leading-relaxed">
              {getServiceShortDescription(service)}
            </p>
            <p className="text-brand-deep dark:text-brand-light mt-4 font-semibold">
              {getServicePriceSummary(service)}
            </p>
            <span className="text-brand-deep dark:text-brand-light mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold">
              Подробнее <ArrowRight size={16} aria-hidden="true" />
            </span>
          </div>
        </Link>
      </Card>
    </RevealOnLoad>
  );
}

export function ServiceGrid() {
  return (
    <section
      id="services"
      aria-label="Список услуг"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:py-16"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => (
          <ServiceCard key={service.id} service={service} index={index} />
        ))}
      </div>
    </section>
  );
}
