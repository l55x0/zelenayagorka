"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { ServiceGalleryImage } from "@/types";

import { Lightbox, type LightboxImage } from "@/components/widgets/Lightbox";

type ServicePhotoGalleryProps = {
  serviceName: string;
  heroImage: string | null;
  gallery: readonly ServiceGalleryImage[];
};

export function ServicePhotoGallery({ serviceName, heroImage, gallery }: ServicePhotoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const lightboxImages = useMemo<LightboxImage[]>(
    () => [
      ...(heroImage ? [{ src: heroImage, alt: `Фотография услуги «${serviceName}», фото 1` }] : []),
      ...gallery,
    ],
    [gallery, heroImage, serviceName],
  );
  const galleryOffset = heroImage ? 1 : 0;

  return (
    <div>
      <div
        data-service-hero
        className="bg-sand-warm dark:bg-dark-bg relative aspect-[4/3] w-full overflow-hidden rounded-2xl sm:aspect-[16/10] sm:max-h-[32rem]"
      >
        {heroImage ? (
          <button
            type="button"
            onClick={() => setActiveIndex(0)}
            aria-label={`Открыть главное фото услуги «${serviceName}» на весь экран`}
            className="group focus-visible:outline-brand relative block size-full focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <Image
              src={heroImage}
              alt={`Фотография услуги «${serviceName}», фото 1`}
              fill
              sizes="(min-width: 1280px) 750px, (min-width: 1024px) calc((100vw - 4rem) * 0.62), calc(100vw - 2rem)"
              loading="eager"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
            />
          </button>
        ) : (
          <p className="text-bark-soft dark:text-sand/70 grid size-full place-items-center text-sm">
            Фотографии появятся позже
          </p>
        )}
      </div>

      {gallery.length > 0 ? (
        <section aria-labelledby="service-gallery-heading" className="mt-5">
          <h2
            id="service-gallery-heading"
            className="font-display text-bark dark:text-sand text-xl font-bold"
          >
            Фотографии
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {gallery.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setActiveIndex(index + galleryOffset)}
                aria-label={`Открыть фотографию: ${image.alt}`}
                className="group focus-visible:outline-brand relative aspect-[4/3] overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                  loading="lazy"
                  className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                />
              </button>
            ))}
          </div>
        </section>
      ) : null}

      <Lightbox
        open={activeIndex !== null}
        images={lightboxImages}
        initialIndex={activeIndex ?? 0}
        onClose={() => setActiveIndex(null)}
      />
    </div>
  );
}
