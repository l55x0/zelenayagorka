import type { Cottage } from "@/types";

export const cottages: Cottage[] = [
  {
    id: "cottage-1",
    slug: "cottage-1",
    name: "Коттедж №1",
    shortDescription: "TODO: краткое описание от заказчика",
    description: "TODO: подробное описание от заказчика",
    areaSqM: null,
    maxGuests: null,
    bedrooms: null,
    bathrooms: null,
    amenities: [],
    weekdayPrice: 19000,
    weekendPrice: 26000,
    deposit: 10000,
    images: {
      hero: null,
      gallery: [],
    },
    isAvailableForBooking: true,
  },
  {
    id: "cottage-2",
    slug: "cottage-2",
    name: "Коттедж №2",
    shortDescription: "TODO: краткое описание от заказчика",
    description: "TODO: подробное описание от заказчика",
    areaSqM: null,
    maxGuests: null,
    bedrooms: null,
    bathrooms: null,
    amenities: [],
    weekdayPrice: 10000,
    weekendPrice: 15000,
    deposit: 5000,
    images: {
      hero: null,
      gallery: [],
    },
    isAvailableForBooking: true,
  },
  {
    id: "cottage-3",
    slug: "cottage-3",
    name: "Коттедж №3",
    shortDescription: "TODO: краткое описание от заказчика",
    description: "TODO: подробное описание от заказчика",
    areaSqM: null,
    maxGuests: null,
    bedrooms: null,
    bathrooms: null,
    amenities: [],
    weekdayPrice: 24000,
    weekendPrice: 36000,
    deposit: 10000,
    images: {
      hero: null,
      gallery: [],
    },
    isAvailableForBooking: true,
  },
  {
    id: "cottage-4",
    slug: "cottage-4",
    name: "Коттедж №4",
    shortDescription: "TODO: краткое описание от заказчика",
    description: "TODO: подробное описание от заказчика",
    areaSqM: null,
    maxGuests: null,
    bedrooms: null,
    bathrooms: null,
    amenities: [],
    weekdayPrice: 10000,
    weekendPrice: 15000,
    deposit: 5000,
    images: {
      hero: null,
      gallery: [],
    },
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
