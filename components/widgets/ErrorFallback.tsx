"use client";

import { AlertTriangle } from "lucide-react";

import { ContactActions } from "@/components/layout/ContactActions";
import { Button } from "@/components/ui/Button";
import { ErrorPageArtwork } from "@/components/widgets/ErrorPageArtwork";

export function ErrorFallback({ retry }: { retry: () => void }) {
  return (
    <section
      aria-labelledby="error-page-title"
      className="bg-sand-warm dark:bg-dark-bg relative isolate overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="bg-brand/10 dark:bg-brand/5 pointer-events-none absolute -top-40 -right-40 -z-10 size-[34rem] rounded-full blur-3xl"
      />
      <div className="mx-auto grid min-h-[62vh] max-w-7xl items-center gap-9 px-4 py-10 sm:py-14 lg:grid-cols-2 lg:gap-16 lg:py-16">
        <ErrorPageArtwork status="500" caption="Мы уже помогаем восстановить маршрут" />

        <div className="order-1 mx-auto w-full max-w-xl lg:order-2">
          <p className="text-brand-dark dark:text-brand-light border-brand/20 bg-brand/10 inline-flex min-h-9 items-center gap-2 rounded-full border px-3 text-xs font-bold tracking-[0.12em] uppercase">
            <AlertTriangle className="size-4" aria-hidden="true" />
            Временная ошибка
          </p>
          <h1
            id="error-page-title"
            className="font-display text-bark dark:text-sand mt-5 text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Что-то пошло не так
          </h1>
          <p className="text-bark-soft dark:text-sand/80 mt-5 max-w-lg text-base leading-7 sm:text-lg sm:leading-8">
            Сейчас не удалось открыть страницу. Попробуйте ещё раз — если не получится, позвоните
            менеджеру, и он поможет.
          </p>

          <Button
            className="shadow-brand/15 mt-7 min-h-12 rounded-2xl px-5 text-base shadow-lg"
            onClick={retry}
          >
            Попробовать снова
          </Button>

          <ContactActions className="mt-7" />
        </div>
      </div>
    </section>
  );
}
