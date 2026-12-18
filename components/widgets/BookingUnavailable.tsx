import { CircleAlert } from "lucide-react";

import { ContactActions } from "@/components/layout/ContactActions";

export function BookingUnavailable() {
  return (
    <div
      role="status"
      className="border-brand/20 bg-sand-warm/80 dark:border-brand-light/20 dark:bg-dark-card flex min-w-0 flex-col gap-4 rounded-2xl border p-4 text-left shadow-xs sm:flex-row sm:items-start sm:p-6"
    >
      <CircleAlert
        className="text-brand-dark dark:text-brand-light size-7 shrink-0 sm:mt-1"
        aria-hidden="true"
      />
      <div className="w-full min-w-0">
        <h3 className="text-bark dark:text-sand font-display text-xl font-bold">
          Форма бронирования временно не работает
        </h3>
        <p className="text-bark-soft dark:text-sand/80 mt-2 leading-relaxed">
          Свяжитесь с нами по телефону, в мессенджере или по email — мы поможем оформить заявку и
          ответим на ваши вопросы.
        </p>
        <ContactActions className="mt-5 items-center sm:items-start" stackOnMobile />
      </div>
    </div>
  );
}
