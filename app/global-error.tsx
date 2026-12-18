"use client";

import { useEffect } from "react";
import { inter, montserrat } from "./fonts";
import "./globals.css";

import { ErrorFallback } from "@/components/widgets/ErrorFallback";
import { cn } from "@/lib/cn";

export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    const savedTheme = window.localStorage.getItem("zg-theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = savedTheme === "dark" || (savedTheme !== "light" && systemPrefersDark);

    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
  }, []);

  return (
    <html lang="ru" className={cn(inter.variable, montserrat.variable)}>
      <head>
        <title>Ошибка — Зелёная Горка</title>
      </head>
      <body className="bg-sand text-bark dark:bg-dark-bg dark:text-sand flex min-h-dvh flex-col antialiased">
        <main id="main-content" className="flex-1">
          <ErrorFallback retry={retry} />
        </main>
      </body>
    </html>
  );
}
