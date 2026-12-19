import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeftRight,
  Banknote,
  Clock,
  Gamepad2,
  IdCard,
  MapPin,
  Shirt,
  Wallet,
  type LucideIcon,
} from "lucide-react";

import { ContactActions } from "@/components/layout/ContactActions";
import { InfoPageLayout } from "@/components/layout/InfoPageLayout";
import { Card } from "@/components/ui/Card";
import { FaqAccordion } from "@/components/widgets/FaqAccordion";
import { faqItems } from "@/lib/data/faq";
import { paymentMethods } from "@/lib/data/payment-methods";
import { tips } from "@/lib/data/tips";

export const metadata: Metadata = {
  title: "Полезная информация",
  description:
    "Ответы на частые вопросы, советы гостям и сведения об оплате отдыха в «Зелёной Горке».",
};

const sections = [
  { id: "faq", title: "Частые вопросы" },
  { id: "tips", title: "Советы гостям" },
  { id: "payment-methods", title: "Способы оплаты" },
] as const;

const tipIcons: Record<string, LucideIcon> = {
  Shirt,
  IdCard,
  Clock,
  Gamepad2,
};

const paymentIcons: Record<string, LucideIcon> = {
  Wallet,
  Banknote,
  MapPin,
  ArrowLeftRight,
};

function getFaqAnswer(id: string, answer: string): string {
  if (!answer.includes("TODO:")) {
    return answer;
  }

  if (id === "faq-pets") {
    return "Условия размещения с животными уточняйте у менеджера до поездки.";
  }

  if (id === "faq-events") {
    return "Возможность и условия проведения мероприятия уточняйте у менеджера.";
  }

  const confirmedPart = answer.slice(0, answer.indexOf("TODO:")).trim();
  return confirmedPart
    ? `${confirmedPart} Актуальные условия уточняйте у менеджера.`
    : "Ответ уточняется. Свяжитесь с менеджером, чтобы узнать актуальные условия.";
}

function getPendingDescription(description: string): string {
  if (!description.includes("TODO:")) {
    return description;
  }

  const confirmedPart = description.slice(0, description.indexOf("TODO:")).trim();
  return confirmedPart
    ? `${confirmedPart} Подробности уточняйте у менеджера.`
    : "Подробная информация уточняется у менеджера.";
}

const displayFaqItems = faqItems.map((item) => ({
  ...item,
  answer: getFaqAnswer(item.id, item.answer),
}));

export default function GuestInfoPage() {
  return (
    <InfoPageLayout
      eyebrow="Планирование поездки"
      title="Полезная информация"
      description="Частые вопросы, советы гостям и способы оплаты. Некоторые условия ещё уточняются — подтвердите их у менеджера перед поездкой."
      sections={sections}
      showTableOfContents={false}
    >
      <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24">
        <h2
          id="faq-heading"
          className="font-display text-bark dark:text-sand mb-4 text-2xl font-bold"
        >
          Частые вопросы
        </h2>
        <FaqAccordion items={displayFaqItems} />
      </section>

      <section id="tips" aria-labelledby="tips-heading" className="scroll-mt-24">
        <h2
          id="tips-heading"
          className="font-display text-bark dark:text-sand mb-4 text-2xl font-bold"
        >
          Советы гостям
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {tips.map((tip) => {
            const Icon = tip.icon ? (tipIcons[tip.icon] ?? Shirt) : Shirt;

            return (
              <Card key={tip.id} className="h-full p-4 sm:p-5">
                <Icon className="text-brand-dark dark:text-brand-light size-6" aria-hidden="true" />
                <h3 className="text-bark dark:text-sand font-display mt-3 font-semibold">
                  {tip.title}
                </h3>
                <p className="text-bark-soft dark:text-sand/75 mt-2 text-sm leading-relaxed">
                  {getPendingDescription(tip.text)}
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      <section
        id="payment-methods"
        aria-labelledby="payment-methods-heading"
        className="scroll-mt-24"
      >
        <h2
          id="payment-methods-heading"
          className="font-display text-bark dark:text-sand mb-4 text-2xl font-bold"
        >
          Способы оплаты
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          {paymentMethods.map((method) => {
            const Icon = method.icon ? (paymentIcons[method.icon] ?? Wallet) : Wallet;

            return (
              <Card key={method.id} className="flex h-full items-start gap-4 p-4 sm:p-5">
                <Icon
                  className="text-brand-dark dark:text-brand-light mt-0.5 size-6 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-bark dark:text-sand font-display font-semibold">
                    {method.title}
                  </h3>
                  <p className="text-bark-soft dark:text-sand/75 mt-2 text-sm leading-relaxed">
                    {getPendingDescription(method.description)}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      <section
        aria-labelledby="guest-info-links-heading"
        className="border-line-light dark:border-line-dark border-t pt-6"
      >
        <h2
          id="guest-info-links-heading"
          className="font-display text-bark dark:text-sand text-xl font-bold"
        >
          Дополнительно
        </h2>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          <Link
            href="/rules"
            className="text-brand-deep dark:text-brand-light inline-flex min-h-11 items-center underline underline-offset-2"
          >
            Правила проживания
          </Link>
          <Link
            href="/privacy"
            className="text-brand-deep dark:text-brand-light inline-flex min-h-11 items-center underline underline-offset-2"
          >
            Политика конфиденциальности
          </Link>
        </div>
      </section>

      <ContactActions />
    </InfoPageLayout>
  );
}
