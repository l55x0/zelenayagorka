import type { Metadata } from "next";

import { CottageGrid } from "@/components/home/HomeSections";
import { CottageCalculator } from "@/components/widgets/CottageCalculator";

export const metadata: Metadata = {
  title: "Коттеджи",
  description: "Коттеджи клуба загородного отдыха «Зелёная Горка» у озера Таватуй.",
};

export default function CottagesPage() {
  return (
    <>
      <header className="bg-sand-warm dark:bg-dark-card/50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
          <p className="text-brand-dark dark:text-brand-light mb-2 text-sm font-semibold tracking-wide uppercase">
            Размещение
          </p>
          <h1 className="text-brand-deep dark:text-sand text-3xl font-bold tracking-tight sm:text-4xl">
            Коттеджи у озера Таватуй
          </h1>
          <p className="text-bark-soft dark:text-sand/80 mt-4 max-w-2xl leading-relaxed">
            Выберите коттедж и рассчитайте предварительную стоимость проживания. Итоговые условия
            подтвердит менеджер.
          </p>
        </div>
      </header>

      <CottageGrid eagerFirstImage showTitle={false} />

      <section id="calculator" className="bg-sand-warm dark:bg-dark-card/50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <CottageCalculator variant="section" />
        </div>
      </section>
    </>
  );
}
