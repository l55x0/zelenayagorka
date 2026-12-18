import type { Metadata } from "next";

import { ContactActions } from "@/components/layout/ContactActions";
import { InfoPageLayout } from "@/components/layout/InfoPageLayout";
import { site } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Политика конфиденциальности",
  description:
    "Информация о персональных данных и контактах оператора сайта «Зелёная Горка»; реквизиты требуют подтверждения.",
};

const privacySections = [
  {
    id: "general",
    title: "Общие положения",
    paragraphs: [
      "Эта страница содержит предварительную структуру политики. Реквизиты оператора и окончательная редакция должны быть подтверждены до запуска сайта.",
      "Оператор персональных данных: сведения уточняются.",
    ],
  },
  {
    id: "data-composition",
    title: "Состав данных",
    paragraphs: [
      "Полный перечень персональных данных и сроки их обработки уточняются оператором. Актуальный перечень будет опубликован до начала приёма заявок.",
    ],
  },
  {
    id: "processing-purposes",
    title: "Цели обработки",
    paragraphs: [
      "Цели обработки и соответствующие категории данных требуют подтверждения оператором и будут указаны в окончательной редакции документа.",
    ],
  },
  {
    id: "processing-basis",
    title: "Основание обработки",
    paragraphs: [
      "Правовые основания обработки персональных данных и порядок получения согласия уточняются оператором.",
    ],
  },
  {
    id: "retention-periods",
    title: "Сроки хранения",
    paragraphs: [
      "Заявки отправляются на email компании и не хранятся в базе сайта.",
      "Сроки хранения сообщений в почтовой системе и порядок удаления требуют подтверждения оператором.",
    ],
  },
  {
    id: "subject-rights",
    title: "Права субъекта персональных данных",
    paragraphs: [
      "Порядок направления запросов и сведения о реализации прав субъекта будут дополнены после подтверждения реквизитов и контактных данных оператора.",
    ],
  },
  {
    id: "consent-withdrawal",
    title: "Отзыв согласия",
    paragraphs: [
      "Адрес и порядок отзыва согласия должны быть подтверждены оператором и будут опубликованы в окончательной редакции политики.",
    ],
  },
  {
    id: "operator-contacts",
    title: "Контакты оператора",
    paragraphs: [
      site.legalName.startsWith("TODO:")
        ? "Наименование и реквизиты оператора персональных данных уточняются."
        : site.legalName,
      `Общий контакт клуба: ${site.email}. Контактные данные оператора и канал для обращений по персональным данным требуют подтверждения.`,
    ],
  },
] as const;

const sections = privacySections.map(({ id, title }) => ({ id, title }));

export default function PrivacyPage() {
  return (
    <InfoPageLayout
      eyebrow="Информация о данных"
      title="Политика конфиденциальности"
      description="Предварительная версия. Реквизиты оператора персональных данных и юридические условия ещё не подтверждены; этот текст не является окончательной политикой."
      sections={sections}
    >
      {privacySections.map((section) => (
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
              <p key={`${section.id}-${index}`}>{paragraph}</p>
            ))}
          </div>
        </section>
      ))}

      <section
        aria-labelledby="privacy-contact-heading"
        className="border-line-light dark:border-line-dark border-t pt-6"
      >
        <h2
          id="privacy-contact-heading"
          className="font-display text-bark dark:text-sand mb-3 text-xl font-bold"
        >
          Связаться с клубом
        </h2>
        <ContactActions />
      </section>
    </InfoPageLayout>
  );
}
