import type { Service, ServiceSeason } from "@/types";

const moneyFormat = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 });

const seasonLabels: Record<ServiceSeason, string> = {
  summer: "Лето",
  winter: "Зима",
  "all-year": "Всесезонно",
};

const unitLabels: Record<Service["unit"], string> = {
  hour: "час",
  day: "сутки",
  "package-10h": "пакет (10 часов)",
  request: "",
};

export function getServiceSeasonLabel(season: ServiceSeason): string {
  return seasonLabels[season];
}

export function getServiceShortDescription(service: Service): string {
  return service.shortDescription.startsWith("TODO:")
    ? "Краткое описание услуги уточняется."
    : service.shortDescription;
}

export function getServiceDescription(service: Service): string {
  return service.description.startsWith("TODO:")
    ? "Подробное описание услуги уточняется. Свяжитесь с нами, чтобы узнать подробности и актуальные условия."
    : service.description;
}

function formatRate(service: Service, amount: number): string {
  const unit = unitLabels[service.unit];
  return `${moneyFormat.format(amount)}\u00a0₽${unit ? ` / ${unit}` : ""}`;
}

export function getServicePriceSummary(service: Service): string {
  if (service.priceOnRequest) {
    return "Цена по запросу";
  }

  if (service.weekdayPrice === null || service.weekendPrice === null) {
    return "Стоимость уточняется";
  }

  const lowestRate = Math.min(service.weekdayPrice, service.weekendPrice);
  return `от ${formatRate(service, lowestRate)}`;
}

export function getServiceRateRows(service: Service): { label: string; value: string }[] {
  if (service.priceOnRequest) {
    return [{ label: "Стоимость", value: "Цена по запросу" }];
  }

  if (service.weekdayPrice === null || service.weekendPrice === null) {
    return [{ label: "Стоимость", value: "Уточняется" }];
  }

  if (service.weekdayPrice === service.weekendPrice) {
    return [{ label: "Стоимость", value: formatRate(service, service.weekdayPrice) }];
  }

  return [
    { label: "Будни", value: formatRate(service, service.weekdayPrice) },
    { label: "Выходные", value: formatRate(service, service.weekendPrice) },
  ];
}

export function formatServiceMoney(amount: number): string {
  return `${moneyFormat.format(amount)}\u00a0₽`;
}
