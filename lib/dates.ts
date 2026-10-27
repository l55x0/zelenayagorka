export const TIME_ZONE = "Asia/Yekaterinburg";

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const MS_PER_DAY = 86_400_000;

export function parseDateISO(value: string): Date | null {
  if (!ISO_DATE_PATTERN.test(value)) {
    return null;
  }

  const [yearText, monthText, dayText] = value.split("-");

  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);

  if (!Number.isSafeInteger(year) || !Number.isSafeInteger(month) || !Number.isSafeInteger(day)) {
    return null;
  }

  const date = new Date(Date.UTC(year, month - 1, day));

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }

  return date;
}

export function formatDateISO(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function addUtcDays(date: Date, days: number): Date {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() + days));
}

export function getTodayYekaterinburg(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function getTomorrowYekaterinburg(now: Date = new Date()): string {
  const today = parseDateISO(getTodayYekaterinburg(now));

  if (!today) {
    throw new Error("Unable to resolve today date in Asia/Yekaterinburg");
  }

  return formatDateISO(addUtcDays(today, 1));
}

export function getNights(checkIn: string, checkOut: string): number | null {
  const start = parseDateISO(checkIn);
  const end = parseDateISO(checkOut);

  if (!start || !end || end.getTime() <= start.getTime()) {
    return null;
  }

  return Math.round((end.getTime() - start.getTime()) / MS_PER_DAY);
}

export function isCheckInAllowed(checkIn: string, now: Date = new Date()): boolean {
  const checkInDate = parseDateISO(checkIn);
  const tomorrow = parseDateISO(getTomorrowYekaterinburg(now));

  if (!checkInDate || !tomorrow) {
    return false;
  }

  return checkInDate.getTime() >= tomorrow.getTime();
}

export function isWeekendNight(date: Date): boolean {
  const day = date.getUTCDay();

  return day === 5 || day === 6;
}

export function forEachNight(
  checkIn: string,
  checkOut: string,
  callback: (night: Date) => void,
): boolean {
  const start = parseDateISO(checkIn);
  const end = parseDateISO(checkOut);

  if (!start || !end || end.getTime() <= start.getTime()) {
    return false;
  }

  let current = start;

  while (current.getTime() < end.getTime()) {
    callback(current);
    current = addUtcDays(current, 1);
  }

  return true;
}
