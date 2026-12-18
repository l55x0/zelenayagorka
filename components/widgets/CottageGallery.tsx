"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { GalleryCategory, GalleryImage } from "@/types";

import { Lightbox, type LightboxImage } from "@/components/widgets/Lightbox";
import { cn } from "@/lib/cn";

const categoryOptions: { id: GalleryCategory | "all"; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "entrance", label: "Входная группа" },
  { id: "bbq", label: "Мангальная зона" },
  { id: "floor-1", label: "1 этаж" },
  { id: "floor-2", label: "2 этаж" },
];

const categoryLabels: Record<GalleryCategory, string> = {
  entrance: "Входная группа",
  bbq: "Мангальная зона",
  "floor-1": "1 этаж",
  "floor-2": "2 этаж",
};

type CottageGalleryProps = {
  cottageName: string;
  images: readonly GalleryImage[];
};

export function CottageGallery({ cottageName, images }: CottageGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory | "all">("all");
  const [showAll, setShowAll] = useState(false);
  const [isCollapsing, setIsCollapsing] = useState(false);
  const [animateCategoryImages, setAnimateCategoryImages] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const heroImage = images[0];

  const visibleImages = useMemo(
    () =>
      activeCategory === "all"
        ? images
        : images.filter((image) => image.category === activeCategory),
    [activeCategory, images],
  );
  const thumbnailImages = visibleImages;
  const displayedImages = showAll || isCollapsing ? thumbnailImages : thumbnailImages.slice(0, 4);

  const lightboxImages = useMemo<LightboxImage[]>(() => {
    const selectedImages =
      heroImage && !visibleImages.some((image) => image.src === heroImage.src)
        ? [heroImage, ...visibleImages]
        : visibleImages;
    return selectedImages.map((image) => ({
      ...image,
      categoryLabel: categoryLabels[image.category],
    }));
  }, [heroImage, visibleImages]);

  return (
    <section aria-label={`Фотографии ${cottageName}`}>
      {heroImage ? (
        <button
          type="button"
          data-cottage-hero
          onClick={() => setLightboxIndex(0)}
          aria-label={`Открыть главное фото: ${heroImage.alt}`}
          className="group focus-visible:outline-brand relative block aspect-[4/3] w-full max-w-4xl overflow-hidden rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 sm:aspect-[16/10] sm:max-h-[32rem]"
        >
          <Image
            src={heroImage.src}
            alt={heroImage.alt}
            fill
            sizes="(min-width: 1280px) 1200px, (min-width: 640px) 92vw, 100vw"
            loading="eager"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
          />
          <span className="sr-only">Открыть фотографию на весь экран</span>
        </button>
      ) : null}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <p className="font-display text-bark dark:text-sand text-xl font-bold">Фотографии</p>
        <p className="text-bark-soft dark:text-sand/70 text-sm" aria-live="polite">
          Фото: {visibleImages.length}
        </p>
      </div>

      <div
        role="group"
        aria-label="Категории фотографий"
        className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
      >
        {categoryOptions.map((option) => {
          const selected = activeCategory === option.id;

          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                if (activeCategory !== option.id) {
                  setActiveCategory(option.id);
                  setAnimateCategoryImages(true);
                } else {
                  setAnimateCategoryImages(false);
                }
                setShowAll(false);
                setIsCollapsing(false);
                setLightboxIndex(null);
              }}
              className={cn(
                "font-display flex min-h-11 w-full items-center justify-center rounded-full border px-3 py-2 text-center text-sm font-semibold transition motion-reduce:transition-none sm:w-auto sm:flex-none",
                "focus-visible:outline-brand focus-visible:outline-2 focus-visible:outline-offset-2",
                selected
                  ? "border-brand-dark bg-brand-dark dark:border-brand-light dark:bg-brand-light text-white dark:text-[#14210B]"
                  : "border-line-light bg-surface text-bark-soft hover:border-brand/50 hover:text-brand-dark dark:border-line-dark dark:bg-dark-card dark:text-sand/75 dark:hover:border-brand-light/50 dark:hover:text-brand-light",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div
        key={activeCategory}
        className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4"
      >
        {displayedImages.map((image, index) => {
          const isExiting = isCollapsing && index >= 4;
          const shouldAnimateImage = animateCategoryImages || (showAll && index >= 4);
          const animationDelay = isExiting
            ? (displayedImages.length - 1 - index) * 12
            : animateCategoryImages
              ? index * 35
              : (index - 4) * 35;
          const imageIndex = lightboxImages.findIndex(
            (lightboxImage) => lightboxImage.src === image.src,
          );

          return (
            <button
              key={image.src}
              type="button"
              onClick={() => setLightboxIndex(imageIndex)}
              aria-label={`Открыть фотографию: ${image.alt}`}
              className={cn(
                "group focus-visible:outline-brand relative aspect-[4/3] overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2",
                isExiting && "photo-grid-exit pointer-events-none",
                !isExiting && shouldAnimateImage && "photo-grid-enter",
              )}
              style={shouldAnimateImage ? { animationDelay: `${animationDelay}ms` } : undefined}
              onAnimationEnd={(event) => {
                if (event.target === event.currentTarget && isExiting && index === 4) {
                  setShowAll(false);
                  setIsCollapsing(false);
                }
              }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1280px) 25vw, (min-width: 640px) 33vw, 50vw"
                loading={index < 4 ? "eager" : "lazy"}
                className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
              />
              <span className="sr-only">{categoryLabels[image.category]}</span>
            </button>
          );
        })}
      </div>

      {thumbnailImages.length > 4 ? (
        <button
          type="button"
          onClick={() => {
            if (showAll) {
              if (isCollapsing) {
                return;
              }
              if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                setShowAll(false);
              } else {
                setIsCollapsing(true);
              }
              return;
            }

            setAnimateCategoryImages(false);
            setIsCollapsing(false);
            setShowAll(true);
          }}
          className="border-line-light bg-surface text-brand-deep hover:border-brand/50 dark:border-line-dark dark:bg-dark-card dark:text-brand-light focus-visible:outline-brand mt-4 inline-flex min-h-11 items-center rounded-xl border px-4 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          {showAll ? "Показать меньше" : `Показать все фотографии (${thumbnailImages.length})`}
        </button>
      ) : null}

      {visibleImages.length === 0 ? (
        <p className="text-bark-soft dark:text-sand/70 mt-4 rounded-xl border border-dashed p-5 text-sm">
          Фотографии этой категории появятся позже.
        </p>
      ) : null}

      <Lightbox
        open={lightboxIndex !== null}
        images={lightboxImages}
        initialIndex={lightboxIndex ?? 0}
        onClose={() => setLightboxIndex(null)}
      />
    </section>
  );
}
