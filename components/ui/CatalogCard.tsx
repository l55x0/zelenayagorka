import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import type { ReactNode } from "react";

import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";

const MAX_HIGHLIGHTS = 4;

type CatalogCardProps = {
  href: string;
  title: string;
  titleId: string;
  image: { src: string | null; alt: string; sizes: string; loading: "eager" | "lazy" };
  maxGuests: number | null;
  imageBadge?: ReactNode;
  highlights: readonly string[];
  rates: readonly { label: string; value: string }[];
  highlightWeekday: boolean;
};

export function CatalogCard({
  href,
  title,
  titleId,
  image,
  maxGuests,
  imageBadge,
  highlights,
  rates,
  highlightWeekday,
}: CatalogCardProps) {
  return (
    <Card className="h-full !p-0">
      <Link
        href={href}
        aria-labelledby={titleId}
        className="group focus-visible:outline-brand dark:focus-visible:outline-brand-light flex h-full flex-col rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <div className="bg-sand-warm dark:bg-dark-bg relative aspect-[4/3] overflow-hidden rounded-t-[calc(var(--radius-2xl)-1px)]">
          {image.src ? (
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={image.sizes}
              loading={image.loading}
              className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
            />
          ) : (
            <span className="text-bark-soft dark:text-sand/70 grid size-full place-items-center text-sm">
              Фотографии появятся позже
            </span>
          )}
          {imageBadge}
          {maxGuests !== null ? (
            <span className="bg-surface/95 text-brand-deep dark:bg-dark-card/95 dark:text-brand-light absolute right-3 bottom-3 inline-flex min-h-8 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold shadow-sm">
              <Users className="size-3.5" aria-hidden="true" />
              до {maxGuests} чел.
            </span>
          ) : null}
        </div>
        <div className="flex grow flex-col gap-3 p-4">
          <h3
            id={titleId}
            className="text-bark dark:text-sand font-display flex items-center justify-between gap-2 text-lg font-bold"
          >
            {title}
            <ArrowRight
              aria-hidden="true"
              className="text-brand-deep dark:text-brand-light size-4 shrink-0 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </h3>
          {highlights.length ? (
            <ul aria-label="Особенности" className="flex flex-wrap gap-1.5">
              {highlights.slice(0, MAX_HIGHLIGHTS).map((highlight) => (
                <li
                  key={highlight}
                  className="bg-sand-warm text-bark-soft dark:bg-dark-bg dark:text-sand/85 rounded-full px-2.5 py-1 text-xs font-medium"
                >
                  {highlight}
                </li>
              ))}
            </ul>
          ) : null}
          <dl className={cn("mt-auto grid gap-2", rates.length > 1 && "grid-cols-2")}>
            {rates.map(({ label, value }) => (
              <div
                key={label}
                className={cn(
                  "min-w-0 rounded-xl border px-2.5 py-2",
                  highlightWeekday && label === "Будни"
                    ? "border-brand/30 bg-brand/10 text-brand-deep dark:border-brand-light/35 dark:bg-brand-light/10 dark:text-brand-light font-bold"
                    : "border-line-light text-bark dark:border-line-dark dark:text-sand font-semibold",
                )}
              >
                <dt className="text-xs">{label}</dt>
                <dd className="mt-0.5 text-xs whitespace-nowrap tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Link>
    </Card>
  );
}
