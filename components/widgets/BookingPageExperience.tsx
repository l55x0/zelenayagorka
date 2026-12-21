"use client";

import { useEffect, useState } from "react";

import { usePathname } from "next/navigation";

import { BookingExperience } from "@/components/widgets/BookingExperience";
import { addUtcDays, formatDateISO, getTomorrowYekaterinburg, parseDateISO } from "@/lib/dates";
import { getInitialSelection } from "@/lib/booking-selection";

type BookingPageExperienceProps = {
  enabled: boolean;
  initialCheckIn: string;
  initialCheckOut: string;
};

export function BookingPageExperience({
  enabled,
  initialCheckIn,
  initialCheckOut,
}: BookingPageExperienceProps) {
  const pathname = usePathname();
  const [selection, setSelection] = useState(() => getInitialSelection(undefined));
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);

  useEffect(() => {
    const objectParam = new URLSearchParams(window.location.search).get("object") ?? undefined;
    setSelection(getInitialSelection(objectParam));
    const nextCheckIn = getTomorrowYekaterinburg();
    const nextCheckInDate = parseDateISO(nextCheckIn);
    setCheckIn(nextCheckIn);
    setCheckOut(nextCheckInDate ? formatDateISO(addUtcDays(nextCheckInDate, 1)) : nextCheckIn);
  }, [pathname]);

  return (
    <BookingExperience
      enabled={enabled}
      initialObjectIds={selection.objectIds}
      initialCheckIn={checkIn}
      initialCheckOut={checkOut}
      initialComment={selection.comment}
    />
  );
}
