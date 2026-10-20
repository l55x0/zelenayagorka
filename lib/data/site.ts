const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const site = {
  name: "Зелёная Горка",
  url: siteUrl,
  legalName: "TODO: реквизиты оператора ПДн",
  address: {
    club: "Свердловская область, Невьянский район, посёлок Калиново, оз. Таватуй",
    office: "Свердловская область, г. Екатеринбург, ул. Нагорная 49, офис № 2",
  },
  phones: [
    {
      display: "+7 999 000-00-01",
      dial: "+79990000001",
    },
    {
      display: "+7 999 000-00-02",
      dial: "+79990000002",
    },
    {
      display: "+7 999 000-00-03",
      dial: "+79990000003",
    },
  ],
  email: "info@zelenayagorka.pro",
  maxUrl: "https://web.max.ru/",
  vkUrl: "#",
  mapUrl: "#",
  routeUrl: "#",
  reviewUrls: {
    twogis: "#",
    flamp: "#",
    yandexMaps: "#",
  },
} as const;
