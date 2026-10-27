import type { RatingLink } from "@/types";
import { site } from "@/lib/data/site";

export const ratingLinks: RatingLink[] = [
  {
    id: "twogis",
    label: "2ГИС",
    url: site.reviewUrls.twogis,
    ariaLabel: "Читать отзывы на 2ГИС",
  },
  {
    id: "flamp",
    label: "Фламп",
    url: site.reviewUrls.flamp,
    ariaLabel: "Читать отзывы на Флампе",
  },
  {
    id: "yandex-maps",
    label: "Яндекс Карты",
    url: site.reviewUrls.yandexMaps,
    ariaLabel: "Читать отзывы на Яндекс Картах",
  },
];
