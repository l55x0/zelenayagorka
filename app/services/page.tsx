import type { Metadata } from "next";

import { ServiceGrid } from "@/components/services/ServiceGrid";

export const metadata: Metadata = {
  title: "Услуги",
  description:
    "Дополнительные услуги клуба загородного отдыха «Зелёная Горка». Актуальные условия подтвердит менеджер.",
};

export default function ServicesPage() {
  return (
    <>
      <header className="bg-sand-warm dark:bg-dark-card/50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
          <p className="text-brand-dark dark:text-brand-light mb-2 text-sm font-semibold tracking-wide uppercase">
            Дополнительные услуги
          </p>
          <h1 className="font-display text-brand-deep dark:text-sand text-3xl font-bold tracking-tight sm:text-4xl">
            Услуги клуба
          </h1>
          <p className="text-bark-soft dark:text-sand/80 mt-4 max-w-2xl leading-relaxed">
            Посмотрите доступные услуги и фотографии. Актуальную стоимость и условия подтвердит
            менеджер.
          </p>
        </div>
      </header>

      <ServiceGrid />
    </>
  );
}
