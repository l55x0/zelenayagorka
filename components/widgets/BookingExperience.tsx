"use client";

import { useEffect, useRef, useState } from "react";

import { BookingForm } from "@/components/widgets/BookingForm";
import { BookingUnavailable } from "@/components/widgets/BookingUnavailable";
import { Card } from "@/components/ui/Card";

type BookingExperienceProps = {
  enabled: boolean;
  initialObjectIds: string[];
  initialCheckIn: string;
  initialCheckOut: string;
  initialComment: string;
};

export function BookingExperience({
  enabled,
  initialObjectIds,
  initialCheckIn,
  initialCheckOut,
  initialComment,
}: BookingExperienceProps) {
  const [unavailable, setUnavailable] = useState(!enabled);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!enabled || !unavailable) {
      return;
    }
    const frame = window.requestAnimationFrame(() => {
      sectionRef.current?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [enabled, unavailable]);

  return (
    <>
      <section
        ref={sectionRef}
        id="booking-request"
        aria-label="Заявка на бронирование"
        className="mx-auto w-full max-w-3xl scroll-mt-24"
      >
        {enabled && !unavailable ? (
          <>
            <h2
              id="booking-request-heading"
              className="font-display text-bark dark:text-sand mb-4 text-2xl font-bold"
            >
              Оставить заявку
            </h2>
            <Card className="p-4 sm:p-7">
              <BookingForm
                key={`${initialObjectIds.join(",")}:${initialComment}`}
                initialObjectIds={initialObjectIds}
                initialCheckIn={initialCheckIn}
                initialCheckOut={initialCheckOut}
                initialComment={initialComment}
                onUnavailable={() => setUnavailable(true)}
              />
            </Card>
          </>
        ) : (
          <BookingUnavailable />
        )}
      </section>

      {enabled && !unavailable ? (
        <section
          id="booking-next-steps"
          aria-labelledby="booking-next-steps-heading"
          className="mx-auto w-full max-w-3xl scroll-mt-24"
        >
          <h2
            id="booking-next-steps-heading"
            className="font-display text-bark dark:text-sand mb-3 text-xl font-bold"
          >
            Что будет дальше
          </h2>
          <Card className="p-5 sm:p-6">
            <ol className="text-bark-soft dark:text-sand/80 list-inside list-decimal space-y-2 leading-relaxed">
              <li>Менеджер свяжется с вами по указанным контактам.</li>
              <li>Подтвердит наличие мест и окончательные условия.</li>
              <li>Расскажет о дальнейших шагах для бронирования.</li>
            </ol>
          </Card>
        </section>
      ) : null}
    </>
  );
}
