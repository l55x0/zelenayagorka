"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/types";

import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";

export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const expanded = openId === item.id;
        const questionId = `faq-question-${item.id}`;
        const answerId = `faq-answer-${item.id}`;

        return (
          <Card key={item.id} className="overflow-hidden !p-0">
            <h3>
              <button
                type="button"
                id={questionId}
                aria-expanded={expanded}
                aria-controls={answerId}
                onClick={() => setOpenId((current) => (current === item.id ? null : item.id))}
                className="text-bark dark:text-sand focus-visible:outline-brand flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
              >
                {item.question}
                <ChevronDown
                  className={cn(
                    "text-brand-dark dark:text-brand-light size-5 shrink-0 transition-transform motion-reduce:transition-none",
                    expanded && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={answerId}
              role="region"
              aria-labelledby={questionId}
              aria-hidden={!expanded}
              data-expanded={expanded}
              className="faq-answer-grid"
            >
              <div className="faq-answer-content">
                <p className="faq-answer-content-inner text-bark-soft dark:text-sand/80 border-line-light dark:border-line-dark border-t px-5 py-4 leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
