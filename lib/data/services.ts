import type { Service } from "@/types";

export const additionalServicesId = "additional-services";

export const services: Service[] = [
  {
    id: "banya-1",
    slug: "banya-1",
    name: "Баня №1",
    shortDescription: "TODO: краткое описание от заказчика",
    description: "TODO: подробное описание от заказчика",
    season: "all-year",
    unit: "hour",
    weekdayPrice: 2000,
    weekendPrice: 3000,
    minimum: "2 часа",
    prepayment: "50% невозвратная",
    deposit: 0,
    priceOnRequest: false,
    images: {
      hero: null,
      gallery: [],
    },
    isAvailableForBooking: true,
  },
  {
    id: "banya-2",
    slug: "banya-2",
    name: "Баня №2",
    shortDescription: "TODO: краткое описание от заказчика",
    description: "TODO: подробное описание от заказчика",
    season: "all-year",
    unit: "hour",
    weekdayPrice: 2000,
    weekendPrice: 3000,
    minimum: "2 часа",
    prepayment: "50% невозвратная",
    deposit: 0,
    priceOnRequest: false,
    images: {
      hero: null,
      gallery: [],
    },
    isAvailableForBooking: true,
  },
  {
    id: "chan",
    slug: "chan",
    name: "Чан",
    shortDescription: "TODO: краткое описание от заказчика",
    description: "TODO: подробное описание от заказчика",
    season: "all-year",
    unit: "hour",
    weekdayPrice: 2000,
    weekendPrice: 3000,
    minimum: "2 часа",
    prepayment: "50% невозвратная",
    deposit: null,
    priceOnRequest: false,
    images: {
      hero: null,
      gallery: [],
    },
    isAvailableForBooking: true,
  },
  {
    id: "besedka",
    slug: "besedka",
    name: "Беседка",
    shortDescription: "TODO: краткое описание от заказчика",
    description: "TODO: подробное описание от заказчика",
    season: "summer",
    unit: "package-10h",
    weekdayPrice: 4000,
    weekendPrice: 8000,
    minimum: "1 пакет (10 часов)",
    prepayment: "2 000 ₽ в будни / 4 000 ₽ в выходные",
    deposit: 0,
    priceOnRequest: false,
    images: {
      hero: null,
      gallery: [],
    },
    isAvailableForBooking: true,
  },
  {
    id: "palatka",
    slug: "palatka",
    name: "Палатка",
    shortDescription: "TODO: краткое описание от заказчика",
    description: "TODO: подробное описание от заказчика",
    season: "summer",
    unit: "day",
    weekdayPrice: 5000,
    weekendPrice: 5000,
    minimum: "1 сутки",
    prepayment: "2 500 ₽ предоплата / 2 500 ₽ при заезде",
    deposit: null,
    priceOnRequest: false,
    images: {
      hero: null,
      gallery: [],
    },
    isAvailableForBooking: true,
  },
  {
    id: "sup-board",
    slug: "sup-board",
    name: "SUP-борд",
    shortDescription: "TODO: краткое описание от заказчика",
    description: "TODO: подробное описание от заказчика",
    season: "summer",
    unit: "request",
    weekdayPrice: null,
    weekendPrice: null,
    minimum: "—",
    prepayment: "50%",
    deposit: null,
    priceOnRequest: true,
    images: {
      hero: null,
      gallery: [],
    },
    isAvailableForBooking: true,
  },
];

export const serviceIds: string[] = services.map((service) => service.id);

const serviceById = new Map<string, Service>(
  services.map((service) => [service.id, service] as const),
);

const serviceBySlug = new Map<string, Service>(
  services.map((service) => [service.slug, service] as const),
);

export function getServiceById(id: string): Service | undefined {
  return serviceById.get(id);
}

export function getServiceBySlug(slug: string): Service | undefined {
  return serviceBySlug.get(slug);
}

export function getServicesByIds(ids: readonly string[]): Service[] {
  return ids.reduce<Service[]>((acc, id) => {
    const service = serviceById.get(id);
    if (service) {
      acc.push(service);
    }
    return acc;
  }, []);
}

export function isServicePriceOnRequest(service: Service): boolean {
  return service.priceOnRequest;
}
