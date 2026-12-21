import type { Cottage, GalleryCategory } from "@/types";
import { assetPath } from "@/lib/assets";

const cottageGalleryCounts: Record<string, Record<GalleryCategory, number>> = {
  "cottage-1": { entrance: 2, bbq: 3, "floor-1": 10, "floor-2": 8 },
  "cottage-2": { entrance: 2, bbq: 1, "floor-1": 5, "floor-2": 3 },
  "cottage-3": { entrance: 8, bbq: 2, "floor-1": 7, "floor-2": 12 },
  "cottage-4": { entrance: 4, bbq: 1, "floor-1": 3, "floor-2": 4 },
};

const galleryCategories: { category: GalleryCategory; filePrefix: string; altLabel: string }[] = [
  { category: "entrance", filePrefix: "exterior", altLabel: "внешний вид" },
  { category: "bbq", filePrefix: "bbq", altLabel: "мангальная зона" },
  { category: "floor-1", filePrefix: "floor1", altLabel: "1 этаж" },
  { category: "floor-2", filePrefix: "floor2", altLabel: "2 этаж" },
];

function createCottageImages(cottageId: string, cottageName: string): Cottage["images"] {
  const counts = cottageGalleryCounts[cottageId];
  if (!counts) {
    throw new Error(`Не найдена конфигурация галереи коттеджа: ${cottageId}`);
  }

  const getImagePath = (prefix: string, index: number) =>
    assetPath(`/images/cottages/${cottageId}/${prefix}-${index}.webp`);

  const gallery = galleryCategories.flatMap(({ category, filePrefix, altLabel }) =>
    Array.from({ length: counts[category] }, (_, index) => ({
      src: getImagePath(filePrefix, index + 1),
      alt: `${cottageName}: ${altLabel}, фото ${index + 1}`,
      category,
    })),
  );

  return {
    hero: getImagePath("exterior", 1),
    gallery,
  };
}

// TODO: подтвердить вместимость и особенности коттеджей перед публикацией.
export const cottages: Cottage[] = [
  {
    id: "cottage-1",
    slug: "cottage-1",
    name: "Коттедж №1",
    shortDescription: "TODO: краткое описание от заказчика",
    description: "TODO: подробное описание от заказчика",
    areaSqM: null,
    maxGuests: 8,
    bedrooms: null,
    bathrooms: null,
    amenities: [],
    highlights: ["У озера", "Мангальная зона", "2 этажа", "Для семей"],
    weekdayPrice: 19000,
    weekendPrice: 26000,
    deposit: 10000,
    images: createCottageImages("cottage-1", "Коттедж №1"),
    isAvailableForBooking: true,
  },
  {
    id: "cottage-2",
    slug: "cottage-2",
    name: "Коттедж №2",
    shortDescription: "TODO: краткое описание от заказчика",
    description: "TODO: подробное описание от заказчика",
    areaSqM: null,
    maxGuests: 4,
    bedrooms: null,
    bathrooms: null,
    amenities: [],
    highlights: ["Уютный формат", "Мангальная зона", "Кухня", "Для семьи"],
    weekdayPrice: 10000,
    weekendPrice: 15000,
    deposit: 5000,
    images: createCottageImages("cottage-2", "Коттедж №2"),
    isAvailableForBooking: true,
  },
  {
    id: "cottage-3",
    slug: "cottage-3",
    name: "Коттедж №3",
    shortDescription: "TODO: краткое описание от заказчика",
    description: "TODO: подробное описание от заказчика",
    areaSqM: null,
    maxGuests: 10,
    bedrooms: null,
    bathrooms: null,
    amenities: [],
    highlights: ["Просторный", "У озера", "Мангальная зона", "Для компании"],
    weekdayPrice: 24000,
    weekendPrice: 36000,
    deposit: 10000,
    images: createCottageImages("cottage-3", "Коттедж №3"),
    isAvailableForBooking: true,
  },
  {
    id: "cottage-4",
    slug: "cottage-4",
    name: "Коттедж №4",
    shortDescription: "TODO: краткое описание от заказчика",
    description: "TODO: подробное описание от заказчика",
    areaSqM: null,
    maxGuests: 4,
    bedrooms: null,
    bathrooms: null,
    amenities: [],
    highlights: ["Уединённый отдых", "Мангальная зона", "Кухня", "Для семьи"],
    weekdayPrice: 10000,
    weekendPrice: 15000,
    deposit: 5000,
    images: createCottageImages("cottage-4", "Коттедж №4"),
    isAvailableForBooking: true,
  },
];

export const cottageIds: string[] = cottages.map((cottage) => cottage.id);

const cottageById = new Map<string, Cottage>(
  cottages.map((cottage) => [cottage.id, cottage] as const),
);

const cottageBySlug = new Map<string, Cottage>(
  cottages.map((cottage) => [cottage.slug, cottage] as const),
);

export function getCottageById(id: string): Cottage | undefined {
  return cottageById.get(id);
}

export function getCottageBySlug(slug: string): Cottage | undefined {
  return cottageBySlug.get(slug);
}

export function getCottagesByIds(ids: readonly string[]): Cottage[] {
  return ids.reduce<Cottage[]>((acc, id) => {
    const cottage = cottageById.get(id);
    if (cottage) {
      acc.push(cottage);
    }
    return acc;
  }, []);
}

export function getCottagePriceFrom(cottage: Cottage): number {
  return Math.min(cottage.weekdayPrice, cottage.weekendPrice);
}
