import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { inter, montserrat } from "./fonts";
import "./globals.css";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SkipLink } from "@/components/layout/SkipLink";
import { site } from "@/lib/data/site";
import { cn } from "@/lib/cn";
import { assetPath } from "@/lib/assets";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const themeInit = `
  (function () {
    try {
      var stored = localStorage.getItem("zg-theme");
      var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      var theme = stored || (prefersDark ? "dark" : "light");
      document.documentElement.classList.toggle("dark", theme === "dark");
      document.documentElement.dataset.theme = theme;

      if (window.location.pathname === ${JSON.stringify(basePath + "/")}) {
        var mobileHero = window.matchMedia("(max-width: 1023px)").matches;
        var heroVariant = "hero-" + theme + (mobileHero ? "-mobile" : "");
        var heroPreload = document.createElement("link");
        heroPreload.rel = "preload";
        heroPreload.as = "image";
        heroPreload.type = "image/avif";
        heroPreload.href = ${JSON.stringify(basePath)} + "/images/hero/" + heroVariant + ".avif";
        heroPreload.setAttribute("fetchpriority", "high");
        document.head.appendChild(heroPreload);
      }
    } catch (e) {}
  })();
`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s — ${site.name}`,
  },
  description:
    "Информационный сайт базы отдыха «Зелёная Горка»: коттеджи, услуги, праздничные тарифы, полезная информация, контакты и заявка.",
  icons: { icon: assetPath("/images/brand/favicon-32.png") },
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    "Зелёная Горка",
    "база отдыха",
    "коттеджи",
    "Таватуй",
    "Невьянский район",
    "бронирование",
    "отдых за городом",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    {
      media: "(prefers-color-scheme: light)",
      color: "#f8f5ee",
    },
    {
      media: "(prefers-color-scheme: dark)",
      color: "#1a1a1a",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="ru"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={cn(inter.variable, montserrat.variable)}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="bg-sand text-bark dark:bg-dark-bg dark:text-sand flex min-h-dvh flex-col antialiased">
        <SkipLink />
        <div id="app-shell" className="flex min-h-dvh flex-col">
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
