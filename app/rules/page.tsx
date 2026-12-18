import type { Metadata } from "next";
import Link from "next/link";

import { ContactActions } from "@/components/layout/ContactActions";
import { InfoPageLayout } from "@/components/layout/InfoPageLayout";
import { ruleSections } from "@/lib/data/rules";

export const metadata: Metadata = {
  title: "Правила проживания",
  description:
    "Справочная информация о заезде, выезде, оплате и правилах проживания в «Зелёной Горке».",
};

const sections = ruleSections.map(({ id, title }) => ({ id, title }));

function getRuleText(paragraph: string): string {
  if (!paragraph.includes("TODO:")) {
    return paragraph;
  }

  const confirmedPart = paragraph.slice(0, paragraph.indexOf("TODO:")).trim();
  return confirmedPart
    ? `${confirmedPart} Финальные условия уточняются у менеджера.`
    : "Финальная редакция этого условия уточняется.";
}

export default function RulesPage() {
  return (
    <InfoPageLayout
      eyebrow="Перед поездкой"
      title="Правила проживания"
      description="Ниже приведена справочная версия правил. Часть условий ещё уточняется у заказчика — перед бронированием подтвердите их у менеджера."
      sections={sections}
    >
      {ruleSections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          aria-labelledby={`${section.id}-heading`}
          className="scroll-mt-24"
        >
          <h2
            id={`${section.id}-heading`}
            className="font-display text-bark dark:text-sand mb-4 text-2xl font-bold"
          >
            {section.title}
          </h2>
          <div className="text-bark-soft dark:text-sand/80 space-y-3 leading-relaxed">
            {section.paragraphs.map((paragraph, index) => (
              <p key={`${section.id}-${index}`}>{getRuleText(paragraph)}</p>
            ))}
          </div>
          {section.id === "general" ? (
            <p className="text-bark-soft dark:text-sand/80 mt-4 leading-relaxed">
              Подробнее о персональных данных — в{" "}
              <Link
                href="/privacy"
                className="text-brand-deep dark:text-brand-light font-medium underline underline-offset-2"
              >
                политике конфиденциальности
              </Link>
              .
            </p>
          ) : null}
        </section>
      ))}

      <section
        aria-labelledby="rules-info-heading"
        className="border-line-light dark:border-line-dark border-t pt-6"
      >
        <h2
          id="rules-info-heading"
          className="font-display text-bark dark:text-sand mb-3 text-xl font-bold"
        >
          Уточнить условия
        </h2>
        <p className="text-bark-soft dark:text-sand/80 mb-5 leading-relaxed">
          Если у вас есть вопросы по правилам, свяжитесь с менеджером.
        </p>
        <ContactActions />
      </section>
    </InfoPageLayout>
  );
}
