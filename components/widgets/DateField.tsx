"use client";

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";

import { AnimatedMessage } from "@/components/ui/AnimatedMessage";
import { Input } from "@/components/ui/Input";
import { addUtcDays, formatDateISO, getTodayYekaterinburg, parseDateISO } from "@/lib/dates";
import { cn } from "@/lib/cn";

type DateFieldProps = {
  label: string;
  name: string;
  value: string;
  min: string;
  error?: string;
  required?: boolean;
  align?: "start" | "end";
  onChange: (value: string) => void;
};

type MonthView = {
  year: number;
  month: number;
};

const weekdays = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];
const dateFormat = new Intl.DateTimeFormat("ru-RU", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "UTC",
});
const accessibleDateFormat = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const monthFormat = new Intl.DateTimeFormat("ru-RU", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function getMonthView(date: Date): MonthView {
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() };
}

function getInitialDate(value: string, min: string): string {
  const validValue = parseDateISO(value) ? value : "";
  const validMin = parseDateISO(min) ? min : "";

  if (validValue && (!validMin || validValue >= validMin)) {
    return validValue;
  }

  return validMin || getTodayYekaterinburg();
}

function dateString(year: number, month: number, day: number): string {
  return formatDateISO(new Date(Date.UTC(year, month, day)));
}

export function DateField({
  label,
  name,
  value,
  min,
  error,
  required = false,
  align = "start",
  onChange,
}: DateFieldProps) {
  const id = useId();
  const nativeInputId = `${id}-native`;
  const labelId = `${id}-label`;
  const valueId = `${id}-value`;
  const errorId = `${id}-error`;
  const calendarId = `${id}-calendar`;
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [popupPosition, setPopupPosition] = useState<{ top: number; left: number } | null>(null);
  const [activeDate, setActiveDate] = useState(() => getInitialDate(value, min));
  const [viewMonth, setViewMonth] = useState(() =>
    getMonthView(parseDateISO(getInitialDate(value, min))!),
  );

  const selectedDate = parseDateISO(value);
  const selectedDateLabel = selectedDate ? dateFormat.format(selectedDate) : "Выберите дату";
  const monthDate = new Date(Date.UTC(viewMonth.year, viewMonth.month, 1));
  const monthLabel = monthFormat.format(monthDate);
  const daysInMonth = new Date(Date.UTC(viewMonth.year, viewMonth.month + 1, 0)).getUTCDate();
  const firstWeekdayOffset = (monthDate.getUTCDay() + 6) % 7;
  const today = getTodayYekaterinburg();
  const monthCells = Array.from({ length: 42 }, (_, index) => {
    const day = index - firstWeekdayOffset + 1;
    return day < 1 || day > daysInMonth ? null : dateString(viewMonth.year, viewMonth.month, day);
  });

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const dismissOnOutsidePointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!rootRef.current?.contains(target) && !calendarRef.current?.contains(target)) {
        setIsOpen(false);
      }
    };
    const dismissOnEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", dismissOnOutsidePointer);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOnOutsidePointer);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [isOpen]);

  useLayoutEffect(() => {
    if (!isOpen) {
      setPopupPosition(null);
      return;
    }

    const updatePopupPosition = () => {
      const trigger = triggerRef.current;
      const calendar = calendarRef.current;
      if (!trigger || !calendar) {
        return;
      }

      const triggerRect = trigger.getBoundingClientRect();
      const calendarRect = calendar.getBoundingClientRect();
      const viewportPadding = 16;
      const gap = 8;
      const spaceBelow = window.innerHeight - triggerRect.bottom - gap;
      const spaceAbove = triggerRect.top - gap;
      const placeAbove = calendarRect.height > spaceBelow && spaceAbove > spaceBelow;
      const maxTop = Math.max(
        viewportPadding,
        window.innerHeight - calendarRect.height - viewportPadding,
      );
      const top = Math.min(
        maxTop,
        Math.max(
          viewportPadding,
          placeAbove ? triggerRect.top - calendarRect.height - gap : triggerRect.bottom + gap,
        ),
      );
      const preferredLeft =
        align === "end" ? triggerRect.right - calendarRect.width : triggerRect.left;
      const maxLeft = Math.max(
        viewportPadding,
        window.innerWidth - calendarRect.width - viewportPadding,
      );
      const left = Math.min(maxLeft, Math.max(viewportPadding, preferredLeft));

      setPopupPosition({ top, left });
    };

    updatePopupPosition();
    window.addEventListener("resize", updatePopupPosition);
    document.addEventListener("scroll", updatePopupPosition, true);
    return () => {
      window.removeEventListener("resize", updatePopupPosition);
      document.removeEventListener("scroll", updatePopupPosition, true);
    };
  }, [align, isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.getElementById(`${calendarId}-day-${activeDate}`)?.focus({ preventScroll: true });
    }
  }, [activeDate, calendarId, isOpen, viewMonth]);

  const openCalendar = () => {
    const initialDate = getInitialDate(value, min);
    setActiveDate(initialDate);
    setViewMonth(getMonthView(parseDateISO(initialDate)!));
    setIsOpen(true);
  };

  const changeMonth = (amount: number) => {
    const nextMonthDate = new Date(Date.UTC(viewMonth.year, viewMonth.month + amount, 1));
    const nextView = getMonthView(nextMonthDate);
    const currentActiveDate = parseDateISO(activeDate);
    const monthDayCount = new Date(Date.UTC(nextView.year, nextView.month + 1, 0)).getUTCDate();
    const nextDay = Math.min(currentActiveDate?.getUTCDate() ?? 1, monthDayCount);
    let nextActiveDate = dateString(nextView.year, nextView.month, nextDay);

    if (min && nextActiveDate < min) {
      nextActiveDate = min;
    }

    setViewMonth(nextView);
    setActiveDate(nextActiveDate);
  };

  const moveActiveDate = (event: ReactKeyboardEvent<HTMLButtonElement>, date: string) => {
    const currentDate = parseDateISO(date);
    if (!currentDate) {
      return;
    }

    const weekdayOffset = (currentDate.getUTCDay() + 6) % 7;
    let dayOffset: number;

    switch (event.key) {
      case "ArrowLeft":
        dayOffset = -1;
        break;
      case "ArrowRight":
        dayOffset = 1;
        break;
      case "ArrowUp":
        dayOffset = -7;
        break;
      case "ArrowDown":
        dayOffset = 7;
        break;
      case "Home":
        dayOffset = -weekdayOffset;
        break;
      case "End":
        dayOffset = 6 - weekdayOffset;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextDate = formatDateISO(addUtcDays(currentDate, dayOffset));
    if (min && nextDate < min) {
      return;
    }

    setActiveDate(nextDate);
    setViewMonth(getMonthView(parseDateISO(nextDate)!));
  };

  const selectDate = (date: string) => {
    onChange(date);
    setActiveDate(date);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div>
      <div className="md:hidden">
        <Input
          id={nativeInputId}
          label={label}
          name={name}
          type="date"
          value={value}
          min={min}
          required={required}
          error={error}
          onChange={(event) => onChange(event.target.value)}
        />
      </div>

      <div className="hidden space-y-1 md:block">
        <span id={labelId} className="text-bark dark:text-sand block text-sm font-medium">
          {label}
          {required ? <span className="ml-1 text-red-600 dark:text-red-400">*</span> : null}
        </span>
        <div ref={rootRef} className="relative">
          <button
            ref={triggerRef}
            type="button"
            aria-labelledby={`${labelId} ${valueId}`}
            aria-describedby={error ? errorId : undefined}
            aria-invalid={error ? true : undefined}
            aria-required={required || undefined}
            aria-haspopup="dialog"
            aria-expanded={isOpen}
            aria-controls={calendarId}
            onClick={() => (isOpen ? setIsOpen(false) : openCalendar())}
            className={cn(
              "bg-surface text-bark focus-visible:outline-brand dark:bg-dark-card dark:text-sand flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border px-3 py-2 text-left text-base focus-visible:outline-2 focus-visible:outline-offset-2",
              error
                ? "border-red-600 dark:border-red-500"
                : "border-line-light dark:border-line-dark",
            )}
          >
            <span id={valueId}>{selectedDateLabel}</span>
            <CalendarDays
              className="text-bark-soft dark:text-sand/70 size-5 shrink-0"
              aria-hidden="true"
            />
          </button>

          {isOpen
            ? createPortal(
                <div
                  id={calendarId}
                  role="dialog"
                  aria-label={`Выберите дату: ${label.toLowerCase()}`}
                  ref={calendarRef}
                  style={{
                    position: "fixed",
                    top: popupPosition?.top ?? 0,
                    left: popupPosition?.left ?? 0,
                    visibility: popupPosition ? "visible" : "hidden",
                  }}
                  className="border-line-light bg-surface dark:border-line-dark dark:bg-dark-card z-[70] max-h-[calc(100dvh-2rem)] w-[26rem] max-w-[calc(100vw-2rem)] overflow-y-auto rounded-2xl border p-5 shadow-xl"
                >
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      aria-label="Предыдущий месяц"
                      disabled={Boolean(
                        min &&
                        (() => {
                          const minDate = parseDateISO(min);
                          return (
                            minDate &&
                            (viewMonth.year < minDate.getUTCFullYear() ||
                              (viewMonth.year === minDate.getUTCFullYear() &&
                                viewMonth.month <= minDate.getUTCMonth()))
                          );
                        })(),
                      )}
                      onClick={() => changeMonth(-1)}
                      className="text-bark-soft dark:text-sand/75 hover:bg-brand/10 dark:hover:bg-brand-light/10 inline-flex size-11 shrink-0 items-center justify-center rounded-xl transition disabled:cursor-not-allowed disabled:opacity-35 motion-reduce:transition-none"
                    >
                      <ChevronLeft className="size-5" aria-hidden="true" />
                    </button>
                    <h3
                      aria-live="polite"
                      className="text-bark dark:text-sand font-display text-center text-base font-semibold capitalize"
                    >
                      {monthLabel}
                    </h3>
                    <button
                      type="button"
                      aria-label="Следующий месяц"
                      onClick={() => changeMonth(1)}
                      className="text-bark-soft dark:text-sand/75 hover:bg-brand/10 dark:hover:bg-brand-light/10 inline-flex size-11 shrink-0 items-center justify-center rounded-xl transition motion-reduce:transition-none"
                    >
                      <ChevronRight className="size-5" aria-hidden="true" />
                    </button>
                  </div>

                  <div role="group" aria-label="Дни месяца" className="mt-3 grid grid-cols-7 gap-1">
                    {weekdays.map((weekday) => (
                      <span
                        key={weekday}
                        aria-hidden="true"
                        className="text-bark-soft dark:text-sand/60 grid size-11 place-items-center text-xs font-semibold"
                      >
                        {weekday}
                      </span>
                    ))}
                    {monthCells.map((date, index) => {
                      if (!date) {
                        return (
                          <span key={`empty-${index}`} aria-hidden="true" className="size-11" />
                        );
                      }

                      const dateObject = parseDateISO(date)!;
                      const disabled = Boolean(min && date < min);
                      const selected = date === value;
                      const isToday = date === today;

                      return (
                        <button
                          key={date}
                          id={`${calendarId}-day-${date}`}
                          type="button"
                          aria-label={accessibleDateFormat.format(dateObject)}
                          aria-pressed={selected}
                          aria-current={isToday ? "date" : undefined}
                          disabled={disabled}
                          tabIndex={activeDate === date ? 0 : -1}
                          onClick={() => selectDate(date)}
                          onKeyDown={(event) => moveActiveDate(event, date)}
                          className={cn(
                            "inline-flex size-11 items-center justify-center rounded-xl border text-sm font-medium transition motion-reduce:transition-none",
                            selected
                              ? "border-brand-dark bg-brand-dark dark:border-brand-light dark:bg-brand-light text-white dark:text-[#14210B]"
                              : "text-bark hover:border-brand/20 hover:bg-brand/10 dark:text-sand dark:hover:border-brand-light/20 dark:hover:bg-brand-light/10 border-transparent",
                            isToday && !selected && "border-brand/40 dark:border-brand-light/40",
                            disabled &&
                              "text-bark-soft/40 dark:text-sand/25 hover:border-transparent hover:bg-transparent dark:hover:bg-transparent",
                          )}
                        >
                          {dateObject.getUTCDate()}
                        </button>
                      );
                    })}
                  </div>

                  <AnimatedMessage
                    id={errorId}
                    message={error}
                    className="mt-3 text-sm text-red-600 dark:text-red-400"
                  />
                </div>,
                document.body,
              )
            : null}
        </div>
      </div>
    </div>
  );
}
