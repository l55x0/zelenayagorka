import { Leaf, Snowflake, Sun } from "lucide-react";
import type { Service, ServiceSeason } from "@/types";

import { CatalogCard } from "@/components/ui/CatalogCard";
import { RevealOnLoad } from "@/components/home/RevealOnLoad";
import { services } from "@/lib/data/services";
import { getServiceRateRows, getServiceSeasonLabel } from "@/lib/service-presentation";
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
      <CatalogCard
        href={`/services/${service.slug}`}
        title={service.name}
        titleId={`${service.id}-card-title`}
        image={{
          src: service.images.hero,
          alt: `Фотография услуги «${service.name}»`,
          sizes: "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
          loading: index < 3 ? "eager" : "lazy",
        }}
        imageBadge={
          <ServiceSeasonBadge season={service.season} className="absolute top-3 left-3" />
        }
        maxGuests={service.maxGuests}
        highlights={service.highlights}
        rates={getServiceRateRows(service)}
        highlightWeekday={
          service.weekdayPrice !== null &&
          service.weekendPrice !== null &&
          service.weekdayPrice < service.weekendPrice
        }
      />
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
