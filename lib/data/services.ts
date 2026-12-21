import type { Service } from "@/types";
import { assetPath } from "@/lib/assets";

const serviceImageCounts: Record<string, number> = {
  "banya-1": 8,
  "banya-2": 8,
  chan: 5,
  besedka: 7,
  palatka: 6,
  "sup-board": 2,
};

function createServiceImages(serviceId: string, serviceName: string): Service["images"] {
  const imageCount = serviceImageCounts[serviceId];
  if (!imageCount) {
    throw new Error(`Не найдена конфигурация фотографий услуги: ${serviceId}`);
  }

  const imagePath = (index: number) => assetPath(`/images/services/${serviceId}/${index}.webp`);

  return {
    hero: imagePath(1),
    gallery: Array.from({ length: imageCount - 1 }, (_, index) => {
      const photoNumber = index + 2;
      return {
        src: imagePath(photoNumber),
        alt: `Фотография услуги «${serviceName}», фото ${photoNumber}`,
      };
    }),
  };
}

export const additionalServicesId = "additional-services";

// TODO: подтвердить вместимость и особенности услуг перед публикацией.
export const services: Service[] = [
  {
    id: "banya-1",
    slug: "banya-1",
    name: "Баня №1",
    shortDescription: "TODO: краткое описание от заказчика",
    description: "TODO: подробное описание от заказчика",
    season: "all-year",
    maxGuests: 6,
    highlights: ["Парная", "Комната отдыха", "У озера", "От 2 часов"],
    unit: "hour",
    weekdayPrice: 2000,
    weekendPrice: 3000,
    minimum: "2 часа",
    prepayment: "50% невозвратная",
    deposit: 0,
    priceOnRequest: false,
    images: createServiceImages("banya-1", "Баня №1"),
    isAvailableForBooking: true,
  },
  {
    id: "banya-2",
    slug: "banya-2",
    name: "Баня №2",
    shortDescription: "TODO: краткое описание от заказчика",
    description: "TODO: подробное описание от заказчика",
    season: "all-year",
    maxGuests: 8,
    highlights: ["Парная", "Комната отдыха", "У озера", "От 2 часов"],
    unit: "hour",
    weekdayPrice: 2000,
    weekendPrice: 3000,
    minimum: "2 часа",
    prepayment: "50% невозвратная",
    deposit: 0,
    priceOnRequest: false,
    images: createServiceImages("banya-2", "Баня №2"),
    isAvailableForBooking: true,
  },
  {
    id: "chan",
    slug: "chan",
    name: "Чан",
    shortDescription: "TODO: краткое описание от заказчика",
    description: "TODO: подробное описание от заказчика",
    season: "all-year",
    maxGuests: 6,
    highlights: ["Под открытым небом", "Подогрев воды", "От 2 часов"],
    unit: "hour",
    weekdayPrice: 2000,
    weekendPrice: 3000,
    minimum: "2 часа",
    prepayment: "50% невозвратная",
    deposit: null,
    priceOnRequest: false,
    images: createServiceImages("chan", "Чан"),
    isAvailableForBooking: true,
  },
  {
    id: "besedka",
    slug: "besedka",
    name: "Беседка",
    shortDescription: "TODO: краткое описание от заказчика",
    description: "TODO: подробное описание от заказчика",
    season: "summer",
    maxGuests: 20,
    highlights: ["У воды", "Стол и скамьи", "Мангальная зона"],
    unit: "package-10h",
    weekdayPrice: 4000,
    weekendPrice: 8000,
    minimum: "10 часов",
    prepayment: "2 000 ₽ в будни / 4 000 ₽ в выходные",
    deposit: 0,
    priceOnRequest: false,
    images: createServiceImages("besedka", "Беседка"),
    isAvailableForBooking: true,
  },
  {
    id: "palatka",
    slug: "palatka",
    name: "Палатка",
    shortDescription: "TODO: краткое описание от заказчика",
    description: "TODO: подробное описание от заказчика",
    season: "summer",
    maxGuests: 4,
    highlights: ["У озера", "На природе", "От 1 суток"],
    unit: "day",
    weekdayPrice: 5000,
    weekendPrice: 5000,
    minimum: "1 сутки",
    prepayment: "2 500 ₽ предоплата / 2 500 ₽ при заезде",
    deposit: null,
    priceOnRequest: false,
    images: createServiceImages("palatka", "Палатка"),
    isAvailableForBooking: true,
  },
  {
    id: "sup-board",
    slug: "sup-board",
    name: "SUP-борд",
    shortDescription: "TODO: краткое описание от заказчика",
    description: "TODO: подробное описание от заказчика",
    season: "summer",
    maxGuests: 1,
    highlights: ["Прогулки по озеру", "Весло в комплекте", "Для начинающих"],
    unit: "request",
    weekdayPrice: null,
    weekendPrice: null,
    minimum: "—",
    prepayment: "50%",
    deposit: null,
    priceOnRequest: true,
    images: createServiceImages("sup-board", "SUP-борд"),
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
