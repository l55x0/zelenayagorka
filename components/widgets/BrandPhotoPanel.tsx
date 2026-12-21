import Image from "next/image";
import { MapPin } from "lucide-react";
import { assetPath } from "@/lib/assets";

type BrandPhotoPanelProps = {
  marker: string;
  caption: string;
};

export function BrandPhotoPanel({ marker, caption }: BrandPhotoPanelProps) {
  return (
    <figure
      data-testid="brand-photo-panel"
      className="relative order-2 mx-auto w-full max-w-xl lg:order-1"
    >
      <div className="shadow-bark/15 ring-bark/10 relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl ring-1 dark:shadow-black/30 dark:ring-white/10">
        <Image
          src={assetPath("/images/hero/hero-light.avif")}
          alt="Деревянный коттедж среди сосен в клубе загородного отдыха «Зелёная Горка»"
          fill
          sizes="(min-width: 1024px) 44vw, (min-width: 640px) 80vw, 100vw"
          loading="eager"
          fetchPriority="high"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#10231b]/85 via-[#10231b]/10 to-black/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-[1.5rem] border border-white/35"
        />

        <div className="bg-sand/90 text-brand-deep absolute top-7 left-7 inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-xs font-bold tracking-[0.16em] uppercase shadow-lg backdrop-blur-sm">
          <span className="bg-brand size-2 rounded-full" aria-hidden="true" />
          {marker}
        </div>

        <figcaption className="absolute right-7 bottom-7 left-7 text-white sm:right-9 sm:bottom-9 sm:left-9">
          <div className="mb-4 flex items-center gap-2 text-sm font-medium text-white/85">
            <MapPin className="size-4 shrink-0" aria-hidden="true" />
            <span>Озеро Таватуй · Свердловская область</span>
          </div>
          <p className="font-display max-w-md text-2xl leading-tight font-bold sm:text-3xl">
            {caption}
          </p>
          <div aria-hidden="true" className="bg-brand-light mt-5 h-px w-16" />
          <p className="mt-4 text-sm font-medium tracking-wide text-white/80">
            «Зелёная Горка» — отдых ближе к природе
          </p>
        </figcaption>
      </div>
    </figure>
  );
}
