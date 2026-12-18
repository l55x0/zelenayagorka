import type { Metadata } from "next";

import { BookingExperience } from "@/components/widgets/BookingExperience";
import { InfoPageLayout } from "@/components/layout/InfoPageLayout";
import { additionalServicesId, services } from "@/lib/data/services";
import { cottages } from "@/lib/data/cottages";
import { addUtcDays, formatDateISO, getTomorrowYekaterinburg, parseDateISO } from "@/lib/dates";
import { config } from "@/lib/config";

export const metadata: Metadata = {
  title: "Бронирование",
  description:
    "Оставьте заявку на проживание или дополнительные услуги в клубе загородного отдыха «Зелёная Горка».",
};

const sections = [{ id: "booking-request", title: "Заявка" }] as const;

type BookingSearchParams = Promise<{ object?: string | string[] }>;

function getInitialSelection(objectParam: string | undefined) {
  if (!objectParam) {
    return { objectIds: [], comment: "" };
  }

  if (objectParam === additionalServicesId) {
    return { objectIds: [additionalServicesId], comment: "" };
  }

  const cottage = cottages.find(
    (item) => item.isAvailableForBooking && (item.id === objectParam || item.slug === objectParam),
  );

  if (cottage) {
    return { objectIds: [cottage.id], comment: "" };
  }

  const service = services.find(
    (item) => item.isAvailableForBooking && (item.id === objectParam || item.slug === objectParam),
  );

  if (service) {
    return {
      objectIds: [additionalServicesId],
      comment: `Интересует услуга «${service.name}».`,
    };
  }

  return { objectIds: [], comment: "" };
}

export default async function BookingPage({ searchParams }: { searchParams: BookingSearchParams }) {
  const params = await searchParams;
  const objectParam = Array.isArray(params.object) ? params.object[0] : params.object;
  const initialSelection = getInitialSelection(objectParam);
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
      <BookingExperience
        enabled={config.bookingFormEnabled}
        initialObjectIds={initialSelection.objectIds}
        initialCheckIn={initialCheckIn}
        initialCheckOut={initialCheckOut}
        initialComment={initialSelection.comment}
      />
    </InfoPageLayout>
  );
}
