import type { Metadata } from "next";

import { InfoPageLayout } from "@/components/layout/InfoPageLayout";
import { BookingPageExperience } from "@/components/widgets/BookingPageExperience";
import { addUtcDays, formatDateISO, getTomorrowYekaterinburg, parseDateISO } from "@/lib/dates";
import { config } from "@/lib/config";

export const metadata: Metadata = {
  title: "Бронирование",
  description:
    "Оставьте заявку на проживание или дополнительные услуги в клубе загородного отдыха «Зелёная Горка».",
};

const sections = [{ id: "booking-request", title: "Заявка" }] as const;

export default function BookingPage() {
  const initialCheckIn = getTomorrowYekaterinburg();
  const checkInDate = parseDateISO(initialCheckIn);
  const initialCheckOut = checkInDate ? formatDateISO(addUtcDays(checkInDate, 1)) : initialCheckIn;

  return (
    <InfoPageLayout
      eyebrow="Планирование отдыха"
      title="Бронирование"
      description={
        config.bookingFormEnabled
          ? "Заполните форму, и менеджер свяжется с вами, чтобы подтвердить доступность, стоимость и условия отдыха."
          : undefined
      }
      sections={sections}
      showTableOfContents={false}
    >
      <BookingPageExperience
        enabled={config.bookingFormEnabled}
        initialCheckIn={initialCheckIn}
        initialCheckOut={initialCheckOut}
      />
    </InfoPageLayout>
  );
}
