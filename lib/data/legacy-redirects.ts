import type { LegacyRedirect } from "@/types";

const individualRedirects: LegacyRedirect[] = [
  {
    source: "/polzovatelskoe-soglashenie",
    destination: "/rules",
    permanent: true,
  },
  {
    source: "/politika-konfidentsialnosti",
    destination: "/privacy",
    permanent: true,
  },
  {
    source: "/o-klube",
    destination: "/#about",
    permanent: true,
  },
  {
    source: "/category/obekty",
    destination: "/cottages",
    permanent: true,
  },
  {
    source: "/obekty/kottedzh-1",
    destination: "/cottages/cottage-1",
    permanent: true,
  },
  {
    source: "/obekty/kottedzh-2",
    destination: "/cottages/cottage-2",
    permanent: true,
  },
  {
    source: "/obekty/kottedzh-3",
    destination: "/cottages/cottage-3",
    permanent: true,
  },
  {
    source: "/obekty/kottedzh-4",
    destination: "/cottages/cottage-4",
    permanent: true,
  },
  {
    source: "/obekty/banya-1",
    destination: "/services/banya-1",
    permanent: true,
  },
  {
    source: "/obekty/banya-3",
    destination: "/services/banya-2",
    permanent: true,
  },
  {
    source: "/obekty/besedka",
    destination: "/services/besedka",
    permanent: true,
  },
  {
    source: "/obekty/otdelnyj-nomer",
    destination: "/services",
    permanent: true,
  },
  {
    source: "/spetsialnye-predlozheniya-i-aktsii",
    destination: "/holiday-prices",
    permanent: true,
  },
  {
    source: "/mestopolozhenie-cluba",
    destination: "/contacts",
    permanent: true,
  },
  {
    source: "/preimushhestva-otdyha-za-gorodom",
    destination: "/#advantages",
    permanent: true,
  },
  {
    source: "/sposoby-oplaty",
    destination: "/guest-info#payment-methods",
    permanent: true,
  },
  {
    source: "/kontaktnaya-informatsiya",
    destination: "/contacts",
    permanent: true,
  },
];

function toServicesRedirects(sources: readonly string[]): LegacyRedirect[] {
  return sources.map((source) => ({
    source,
    destination: "/services",
    permanent: true,
  }));
}

const eventRedirects = toServicesRedirects([
  "/organizovat-den-rozhdeniya-yubilej-ili-banket",
  "/ukrashenie-zala-na-den-rozhdeniya",
  "/organizatsiya-banketa-i-zastolya",
  "/organizovat-korporativ",
  "/organizatsiya-zastolya-ili-fursheta",
  "/ukrashenie-zala-dlya-provedeniya-korporativa",
  "/vedushhie-i-didzhei-dlya-korporativa",
  "/organizatsiya-svadby",
  "/vedushhie-i-didzhei-dlya-svadby",
  "/vyezdnaya-registratsiya-braka",
  "/ukrashenie-zala",
  "/organizatsiya-banketa",
  "/foto-i-videosemka-svadby",
]);

const entertainmentRedirects = toServicesRedirects([
  "/semejnyj-otdyh",
  "/provesti-piknik-lyubogo-masshtaba",
  "/katanie-na-loshadyah-i-sanyah",
  "/arendovat-lodku-kater-ili-katamaran",
  "/shodit-na-ekskursiyu-na-skaly-sem-bratev",
  "/poezdit-na-kvadrotsiklah",
  "/posetit-gornolyzhnyj-kompleks-stozhok",
]);

const catchAllRedirect: LegacyRedirect = {
  source: "/obekty/:path*",
  destination: "/services",
  permanent: true,
};

export const legacyRedirects: LegacyRedirect[] = [
  ...individualRedirects,
  ...eventRedirects,
  ...entertainmentRedirects,
  catchAllRedirect,
];

export function getLegacyRedirectSources(): string[] {
  return legacyRedirects.map((redirect) => redirect.source);
}

export function isLegacyRedirectSourceUnique(): boolean {
  const sources = getLegacyRedirectSources();
  return new Set(sources).size === sources.length;
}
