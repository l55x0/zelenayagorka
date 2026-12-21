"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, CircleAlert, Minus, Plus } from "lucide-react";

import { AnimatedMessage } from "@/components/ui/AnimatedMessage";
import { Button } from "@/components/ui/Button";
import { BookingUnavailable } from "@/components/widgets/BookingUnavailable";
import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";
import { DateField } from "@/components/widgets/DateField";
import { cottages } from "@/lib/data/cottages";
import { additionalServicesId } from "@/lib/data/services";
import { addUtcDays, formatDateISO, parseDateISO } from "@/lib/dates";
import { normalizeRussianPhone } from "@/lib/phone";
import { generateUuid } from "@/lib/uuid";
import { cn } from "@/lib/cn";
import type {
  BookingErrorCode,
  BookingObjectOption,
  BookingResponse,
  BookingSuccessResponse,
  BookingRequest,
  ValidationFieldError,
} from "@/types";

type BookingFormProps = {
  initialObjectIds: string[];
  initialCheckIn: string;
  initialCheckOut: string;
  initialComment?: string;
  onUnavailable?: () => void;
};

type FormValues = Omit<
  Pick<
    BookingRequest,
    | "fullName"
    | "checkIn"
    | "checkOut"
    | "guests"
    | "phone"
    | "email"
    | "comment"
    | "birthday"
    | "consent"
  >,
  "guests"
> & { guests: string };

type BookingStep = 1 | 2 | 3;

const bookingSteps = ["Параметры отдыха", "Контакты", "Проверка"] as const;
const bookingErrorCodes = new Set<BookingErrorCode>([
  "method_not_allowed",
  "service_unavailable",
  "unsupported_media_type",
  "payload_too_large",
  "invalid_json",
  "forbidden",
  "validation_error",
  "duplicate_request",
  "too_many_requests",
  "email_send_failed",
  "internal_error",
]);
const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true";
const summaryDateFormat = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const bookingOptions: BookingObjectOption[] = [
  ...cottages
    .filter((cottage) => cottage.isAvailableForBooking)
    .map((cottage) => ({ id: cottage.id, label: cottage.name, kind: "cottage" as const })),
  {
    id: additionalServicesId,
    label: "Дополнительные услуги",
    sublabel: "Баня, чан, беседка и другие услуги",
    kind: "additional-services",
  },
];

function formatSummaryDate(value: string): string {
  const date = parseDateISO(value);
  return date ? summaryDateFormat.format(date) : "Не выбрана";
}

function isBookingErrorResponse(value: unknown): value is Extract<BookingResponse, { ok: false }> {
  return (
    typeof value === "object" &&
    value !== null &&
    "ok" in value &&
    value.ok === false &&
    "error" in value &&
    typeof value.error === "string" &&
    bookingErrorCodes.has(value.error as BookingErrorCode)
  );
}

function getErrorMessage(code: BookingErrorCode): string {
  switch (code) {
    case "validation_error":
      return "Проверьте данные в форме и попробуйте ещё раз.";
    case "duplicate_request":
      return "Похожая заявка уже отправлена. Если это не так, свяжитесь с нами.";
    case "too_many_requests":
      return "Получено слишком много заявок. Попробуйте отправить форму позже.";
    case "email_send_failed":
      return "Не удалось отправить заявку. Попробуйте ещё раз или свяжитесь с нами.";
    case "forbidden":
      return "Не удалось подтвердить запрос. Обновите страницу и попробуйте ещё раз.";
    case "unsupported_media_type":
    case "payload_too_large":
    case "invalid_json":
    case "internal_error":
    case "method_not_allowed":
    case "service_unavailable":
      return "Временно не удалось отправить заявку. Попробуйте позже или свяжитесь с нами.";
  }
}

export function BookingForm({
  initialObjectIds,
  initialCheckIn,
  initialCheckOut,
  initialComment = "",
  onUnavailable,
}: BookingFormProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    checkIn: initialCheckIn,
    checkOut: initialCheckOut,
    guests: "2",
    phone: "",
    email: "",
    comment: initialComment,
    birthday: false,
    consent: false,
  });
  const [selectedObjectIds, setSelectedObjectIds] = useState(() =>
    initialObjectIds.filter((id) => bookingOptions.some((option) => option.id === id)),
  );
  const [currentStep, setCurrentStep] = useState<BookingStep>(1);
  const [fieldErrors, setFieldErrors] = useState<ValidationFieldError>({});
  const [submitError, setSubmitError] = useState("");
  const [success, setSuccess] = useState<BookingSuccessResponse | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUnavailable, setIsUnavailable] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const validationSummaryRef = useRef<HTMLDivElement>(null);
  const shouldScrollToValidationSummaryRef = useRef(false);
  const outcomeRef = useRef<HTMLDivElement>(null);
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const idempotencyKeyRef = useRef<string | null>(null);

  const selectedOptions = bookingOptions.filter((option) => selectedObjectIds.includes(option.id));

  useEffect(() => {
    if (!success && !isUnavailable) {
      return;
    }
    window.requestAnimationFrame(() => {
      outcomeRef.current?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
    });
  }, [isUnavailable, success]);

  useEffect(() => {
    if (!shouldScrollToValidationSummaryRef.current) {
      return;
    }
    shouldScrollToValidationSummaryRef.current = false;
    let scrollTimeout = 0;
    const frame = window.requestAnimationFrame(() => {
      scrollTimeout = window.setTimeout(() => {
        const summary = validationSummaryRef.current;
        const formHeading = document.getElementById("booking-request-heading");
        if (summary && formHeading) {
          const headerHeight =
            document.querySelector("header")?.getBoundingClientRect().height ?? 0;
          const targetTop =
            window.scrollY + formHeading.getBoundingClientRect().top - headerHeight - 48;
          window.scrollTo({
            top: Math.max(0, targetTop),
            behavior: "auto",
          });
          summary.focus({ preventScroll: true });
        }
      }, 220);
    });
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(scrollTimeout);
    };
  }, [currentStep, fieldErrors]);

  const markUnavailable = () => {
    setIsUnavailable(true);
    onUnavailable?.();
  };

  const showValidationErrors = (errors: ValidationFieldError, step = currentStep) => {
    shouldScrollToValidationSummaryRef.current = Object.values(errors).some(Boolean);
    setFieldErrors(errors);
    if (step !== currentStep) {
      setCurrentStep(step);
    }
  };

  const validateField = (field: keyof FormValues, nextValues: FormValues): string | undefined => {
    switch (field) {
      case "fullName": {
        const fullName = nextValues.fullName.trim().replace(/\s+/g, " ");
        if (fullName.length < 2) return "ФИО должно содержать минимум 2 символа.";
        if (fullName.length > 100) return "ФИО не должно превышать 100 символов.";
        return undefined;
      }
      case "phone":
        if (!nextValues.phone.trim()) return "Укажите номер телефона.";
        if (nextValues.phone.length > 30) return "Телефон не должен превышать 30 символов.";
        if (!normalizeRussianPhone(nextValues.phone)) {
          return "Укажите корректный российский номер телефона.";
        }
        return undefined;
      case "email":
        if (!nextValues.email.trim()) return "Укажите email.";
        if (nextValues.email.length > 254) return "Email не должен превышать 254 символов.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextValues.email.trim())) {
          return "Укажите корректный email.";
        }
        return undefined;
      case "comment":
        return nextValues.comment.length > 1000
          ? "Комментарий не должен превышать 1000 символов."
          : undefined;
      case "checkIn":
        if (!parseDateISO(nextValues.checkIn)) return "Укажите корректную дату заезда.";
        if (nextValues.checkIn < initialCheckIn) {
          return "Дата заезда не может быть раньше завтрашнего дня.";
        }
        return undefined;
      case "checkOut":
        if (!parseDateISO(nextValues.checkOut)) return "Укажите корректную дату выезда.";
        if (nextValues.checkOut <= nextValues.checkIn) {
          return "Дата выезда должна быть позже даты заезда.";
        }
        if (parseDateISO(nextValues.checkIn)) {
          const nights =
            (parseDateISO(nextValues.checkOut)!.getTime() -
              parseDateISO(nextValues.checkIn)!.getTime()) /
            86_400_000;
          if (nights > 365) return "Максимальный срок — 365 ночей.";
        }
        return undefined;
      case "guests": {
        const guests = Number(nextValues.guests);
        return !Number.isInteger(guests) || guests < 1 || guests > 100
          ? "Укажите количество гостей от 1 до 100."
          : undefined;
      }
      case "consent":
        return nextValues.consent
          ? undefined
          : "Подтвердите согласие на обработку персональных данных.";
      case "birthday":
        return undefined;
    }
  };

  const updateField = <K extends keyof FormValues>(field: K, value: FormValues[K]) => {
    idempotencyKeyRef.current = null;
    const nextValues = { ...values, [field]: value };
    setValues((current) => ({ ...current, [field]: value }));
    const error = validateField(field, nextValues);
    setFieldErrors((current) => ({
      ...current,
      [field]: error,
      ...(field === "checkIn" ? { checkOut: validateField("checkOut", nextValues) } : {}),
      root: undefined,
    }));
    setSubmitError("");
  };

  const toggleObject = (id: string) => {
    idempotencyKeyRef.current = null;
    const nextObjectIds = selectedObjectIds.includes(id)
      ? selectedObjectIds.filter((selectedId) => selectedId !== id)
      : [...selectedObjectIds, id];
    setSelectedObjectIds(nextObjectIds);
    setFieldErrors((current) => ({
      ...current,
      objectIds:
        nextObjectIds.length > 0 ? undefined : "Выберите коттедж или дополнительную услугу.",
      root: undefined,
    }));
    setSubmitError("");
  };

  const updateCheckIn = (checkIn: string) => {
    const parsedCheckIn = parseDateISO(checkIn);
    const checkOut =
      checkIn && values.checkOut <= checkIn && parsedCheckIn
        ? formatDateISO(addUtcDays(parsedCheckIn, 1))
        : values.checkOut;
    const nextValues = { ...values, checkIn, checkOut };
    idempotencyKeyRef.current = null;
    setValues((current) => ({ ...current, checkIn, checkOut }));
    setFieldErrors((current) => ({
      ...current,
      checkIn: validateField("checkIn", nextValues),
      checkOut: validateField("checkOut", nextValues),
      root: undefined,
    }));
    setSubmitError("");
  };

  const adjustGuests = (amount: number) => {
    const currentCount = Number(values.guests) || 1;
    const nextCount = Math.max(1, Math.min(100, currentCount + amount));
    updateField("guests", String(nextCount));
  };

  const goToStep = (step: BookingStep) => {
    setCurrentStep(step);
    window.requestAnimationFrame(() => {
      const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth";
      formRef.current?.scrollIntoView({ behavior, block: "start" });
      stepHeadingRef.current?.focus({ preventScroll: true });
    });
  };

  const validateRestStep = () => {
    const errors: ValidationFieldError = {};
    if (selectedObjectIds.length === 0) {
      errors.objectIds = "Выберите коттедж или дополнительную услугу.";
    }
    if (!parseDateISO(values.checkIn)) {
      errors.checkIn = "Укажите корректную дату заезда.";
    } else if (values.checkIn < initialCheckIn) {
      errors.checkIn = "Дата заезда не может быть раньше завтрашнего дня.";
    }
    if (!parseDateISO(values.checkOut)) {
      errors.checkOut = "Укажите корректную дату выезда.";
    } else if (values.checkOut <= values.checkIn) {
      errors.checkOut = "Дата выезда должна быть позже даты заезда.";
    }
    const guests = Number(values.guests);
    if (!Number.isInteger(guests) || guests < 1 || guests > 100) {
      errors.guests = "Укажите количество гостей от 1 до 100.";
    }

    showValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const continueToContacts = () => {
    if (validateRestStep()) {
      goToStep(2);
    }
  };

  const validateContactsStep = () => {
    const errors: ValidationFieldError = {};
    const fullName = values.fullName.trim().replace(/\s+/g, " ");
    if (fullName.length < 2) {
      errors.fullName = "ФИО должно содержать минимум 2 символа.";
    } else if (fullName.length > 100) {
      errors.fullName = "ФИО не должно превышать 100 символов.";
    }
    if (!values.phone.trim()) {
      errors.phone = "Укажите номер телефона.";
    } else if (values.phone.length > 30) {
      errors.phone = "Телефон не должен превышать 30 символов.";
    } else if (!normalizeRussianPhone(values.phone)) {
      errors.phone = "Укажите корректный российский номер телефона.";
    }
    if (!values.email.trim()) {
      errors.email = "Укажите email.";
    } else if (values.email.length > 254) {
      errors.email = "Email не должен превышать 254 символов.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      errors.email = "Укажите корректный email.";
    }
    if (values.comment.length > 1000) {
      errors.comment = "Комментарий не должен превышать 1000 символов.";
    }

    showValidationErrors(errors);
    if (Object.keys(errors).length === 0) {
      updateField("fullName", fullName);
      return true;
    }
    return false;
  };

  const continueToReview = () => {
    if (validateContactsStep()) {
      goToStep(3);
    }
  };

  const requestStep = (step: BookingStep) => {
    if (step <= currentStep) {
      goToStep(step);
      return;
    }
    if (currentStep === 1 && !validateRestStep()) {
      return;
    }
    if (step === 3 && !validateContactsStep()) {
      goToStep(2);
      return;
    }
    goToStep(step);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isDemoMode) {
      return;
    }
    setSubmitError("");
    setFieldErrors({});

    if (selectedObjectIds.length === 0) {
      showValidationErrors({ objectIds: "Выберите коттедж или дополнительную услугу." }, 1);
      return;
    }

    if (!values.checkIn || !values.checkOut) {
      showValidationErrors(
        {
          ...(!values.checkIn ? { checkIn: "Укажите дату заезда." } : {}),
          ...(!values.checkOut ? { checkOut: "Укажите дату выезда." } : {}),
        },
        1,
      );
      return;
    }

    if (values.checkOut <= values.checkIn) {
      showValidationErrors({ checkOut: "Дата выезда должна быть позже даты заезда." }, 1);
      return;
    }

    const guests = Number(values.guests);
    if (!Number.isInteger(guests) || guests < 1 || guests > 100) {
      showValidationErrors({ guests: "Укажите количество гостей от 1 до 100." }, 1);
      return;
    }

    if (!values.consent) {
      showValidationErrors({ consent: "Подтвердите согласие на обработку персональных данных." });
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData(event.currentTarget);
      const payload: BookingRequest = {
        ...values,
        guests,
        objectIds: selectedObjectIds,
        consent: values.consent,
        website: String(formData.get("website") ?? ""),
        idempotencyKey: (idempotencyKeyRef.current ??= generateUuid()),
      };
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      let result: unknown;
      try {
        result = await response.json();
      } catch {
        markUnavailable();
        return;
      }

      if (
        response.ok &&
        typeof result === "object" &&
        result !== null &&
        "ok" in result &&
        result.ok === true &&
        "bookingId" in result &&
        typeof result.bookingId === "string" &&
        "message" in result &&
        typeof result.message === "string"
      ) {
        setSuccess({ ok: true, bookingId: result.bookingId, message: result.message });
        return;
      }

      if (isBookingErrorResponse(result)) {
        const errors = result.fields ?? {};
        const errorStep =
          errors.objectIds || errors.checkIn || errors.checkOut || errors.guests
            ? 1
            : errors.fullName || errors.phone || errors.email || errors.comment
              ? 2
              : currentStep;
        showValidationErrors(errors, errorStep);
        setSubmitError(getErrorMessage(result.error));
      } else {
        markUnavailable();
      }
    } catch {
      markUnavailable();
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isUnavailable) {
    return (
      <div ref={outcomeRef} className="scroll-mt-24">
        <BookingUnavailable />
      </div>
    );
  }

  if (success) {
    return (
      <div ref={outcomeRef} className="scroll-mt-24">
        <div className="border-brand/25 bg-brand/5 dark:border-brand-light/25 dark:bg-brand-light/10 rounded-2xl border p-5 sm:p-7">
          <CheckCircle2
            className="text-brand-dark dark:text-brand-light size-10"
            aria-hidden="true"
          />
          <h3 className="text-bark dark:text-sand font-display mt-4 text-xl font-bold">
            Заявка отправлена
          </h3>
          <p className="text-bark-soft dark:text-sand/80 mt-2 leading-relaxed">
            {success.message} Менеджер уточнит доступность и итоговые условия.
          </p>
          <p className="text-bark-soft dark:text-sand/70 mt-3 text-sm">
            Номер заявки:{" "}
            <span className="text-bark dark:text-sand font-semibold">{success.bookingId}</span>
          </p>
          <Link
            href="/cottages"
            className="text-brand-deep dark:text-brand-light mt-5 inline-flex min-h-11 items-center gap-2 font-semibold"
          >
            Вернуться к коттеджам
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} className="scroll-mt-24 space-y-6" onSubmit={handleSubmit}>
      <AnimatedMessage
        visible={Object.values(fieldErrors).some(Boolean)}
        className="scroll-mt-24 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-800 outline-none dark:border-red-400/40 dark:bg-red-950/30 dark:text-red-200"
      >
        <div
          ref={validationSummaryRef}
          tabIndex={-1}
          role={Object.values(fieldErrors).some(Boolean) ? "alert" : undefined}
        >
          <p className="font-semibold">Проверьте форму: найдены ошибки</p>
          <ul className="mt-2 list-inside list-disc space-y-1">
            {Object.entries(fieldErrors)
              .filter((entry): entry is [string, string] => Boolean(entry[1]))
              .map(([field, message]) => (
                <li key={field}>{message}</li>
              ))}
          </ul>
        </div>
      </AnimatedMessage>
      <AnimatedMessage
        message={submitError}
        visible={Boolean(submitError)}
        role="alert"
        className="flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-800 dark:border-red-400/40 dark:bg-red-950/30 dark:text-red-200"
      >
        <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
        <div>
          <p className="font-semibold">Не удалось отправить заявку</p>
          <p className="mt-1">{submitError}</p>
          {fieldErrors.root ? <p className="mt-1">{fieldErrors.root}</p> : null}
        </div>
      </AnimatedMessage>

      <section aria-label="Прогресс заполнения" className="space-y-4">
        <ol className="grid grid-cols-3 gap-2 sm:gap-3">
          {bookingSteps.map((label, index) => {
            const step = (index + 1) as BookingStep;
            const active = currentStep === step;
            const completed = currentStep > step;
            return (
              <li key={label} className="min-w-0">
                <button
                  type="button"
                  aria-label={`Этап ${step}: ${label}`}
                  aria-current={active ? "step" : undefined}
                  disabled={isSubmitting}
                  onClick={() => requestStep(step)}
                  className={cn(
                    "focus-visible:outline-brand flex min-h-[4.5rem] w-full min-w-0 flex-col items-center justify-center gap-1 rounded-xl border px-1 py-2 text-center text-[11px] leading-tight font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:min-h-12 sm:flex-row sm:justify-start sm:gap-3 sm:px-4 sm:text-left sm:text-sm",
                    active
                      ? "border-brand bg-brand/10 text-brand-deep dark:border-brand-light dark:bg-brand-light/15 dark:text-brand-light"
                      : completed
                        ? "border-brand/30 bg-brand/5 text-brand-dark dark:border-brand-light/25 dark:bg-brand-light/10 dark:text-brand-light"
                        : "border-line-light text-bark-soft dark:border-line-dark dark:text-sand/60",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold",
                      active || completed
                        ? "bg-brand-dark dark:bg-brand-light text-white dark:text-[#14210B]"
                        : "bg-sand-warm text-bark-soft dark:bg-dark-bg dark:text-sand/60",
                    )}
                  >
                    {completed ? <Check className="size-4" aria-hidden="true" /> : step}
                  </span>
                  <span className="min-w-0 break-words whitespace-normal">{label}</span>
                </button>
              </li>
            );
          })}
        </ol>
        <div>
          <p className="text-brand-dark dark:text-brand-light text-xs font-semibold tracking-wide uppercase">
            Шаг {currentStep} из 3
          </p>
          <h3
            ref={stepHeadingRef}
            tabIndex={-1}
            className="font-display text-bark dark:text-sand mt-1 text-xl font-bold"
          >
            {bookingSteps[currentStep - 1]}
          </h3>
        </div>
      </section>

      {currentStep === 1 ? (
        <div className="space-y-6">
          <fieldset aria-describedby={fieldErrors.objectIds ? "booking-objects-error" : undefined}>
            <legend className="text-bark dark:text-sand font-display mb-3 font-semibold">
              Что хотите забронировать? <span className="text-red-600 dark:text-red-400">*</span>
            </legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {bookingOptions.map((option) => {
                const selected = selectedObjectIds.includes(option.id);
                return (
                  <Checkbox
                    key={option.id}
                    name="objectIds"
                    value={option.id}
                    checked={selected}
                    onChange={() => toggleObject(option.id)}
                    aria-invalid={fieldErrors.objectIds ? true : undefined}
                    aria-describedby={fieldErrors.objectIds ? "booking-objects-error" : undefined}
                    className={cn(
                      "min-h-16 rounded-xl border p-4 transition motion-reduce:transition-none",
                      selected
                        ? "border-brand bg-brand/10 dark:border-brand-light dark:bg-brand/15"
                        : "border-line-light hover:border-brand/40 dark:border-line-dark dark:hover:border-brand-light/40",
                    )}
                    label={
                      <span className="min-w-0">
                        <span className="text-bark dark:text-sand block font-semibold">
                          {option.label}
                        </span>
                        {option.sublabel ? (
                          <span className="text-bark-soft dark:text-sand/70 mt-1 block text-sm">
                            {option.sublabel}
                          </span>
                        ) : null}
                      </span>
                    }
                  />
                );
              })}
            </div>
            {fieldErrors.objectIds ? (
              <p id="booking-objects-error" className="mt-2 text-sm text-red-600 dark:text-red-400">
                {fieldErrors.objectIds}
              </p>
            ) : null}
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <DateField
              label="Дата заезда"
              name="checkIn"
              value={values.checkIn}
              min={initialCheckIn}
              required
              error={fieldErrors.checkIn}
              onChange={updateCheckIn}
            />
            <DateField
              label="Дата выезда"
              name="checkOut"
              value={values.checkOut}
              min={values.checkIn || initialCheckIn}
              required
              error={fieldErrors.checkOut}
              onChange={(checkOut) => updateField("checkOut", checkOut)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 sm:items-end">
            <div className="space-y-1">
              <label
                htmlFor="booking-guests"
                className="text-bark dark:text-sand block text-sm font-medium"
              >
                Количество гостей <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <div
                className={cn(
                  "bg-surface dark:bg-dark-card focus-within:outline-brand flex min-h-12 items-center gap-2 rounded-xl border p-1 focus-within:outline-2 focus-within:outline-offset-2",
                  fieldErrors.guests
                    ? "border-red-600 dark:border-red-500"
                    : "border-line-light dark:border-line-dark",
                )}
              >
                <input
                  id="booking-guests"
                  className="guest-count-input text-bark dark:text-sand min-h-11 min-w-0 flex-1 bg-transparent px-3 py-2 text-base outline-none"
                  name="guests"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={100}
                  step={1}
                  value={values.guests}
                  required
                  aria-invalid={fieldErrors.guests ? true : undefined}
                  aria-describedby={fieldErrors.guests ? "booking-guests-error" : undefined}
                  onChange={(event) => updateField("guests", event.target.value)}
                />
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  className="rounded-lg"
                  aria-label="Уменьшить количество гостей"
                  disabled={isSubmitting || Number(values.guests) <= 1}
                  onClick={() => adjustGuests(-1)}
                >
                  <Minus className="size-4" aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  className="rounded-lg"
                  aria-label="Увеличить количество гостей"
                  disabled={isSubmitting || Number(values.guests) >= 100}
                  onClick={() => adjustGuests(1)}
                >
                  <Plus className="size-4" aria-hidden="true" />
                </Button>
              </div>
              {fieldErrors.guests ? (
                <p id="booking-guests-error" className="text-sm text-red-600 dark:text-red-400">
                  {fieldErrors.guests}
                </p>
              ) : null}
            </div>
            <Checkbox
              label="У нас будет день рождения"
              name="birthday"
              checked={values.birthday}
              onChange={(event) => updateField("birthday", event.target.checked)}
            />
          </div>
        </div>
      ) : null}

      {currentStep === 2 ? (
        <div className="space-y-6">
          <Input
            label="ФИО"
            name="fullName"
            type="text"
            autoComplete="name"
            spellCheck={false}
            minLength={2}
            maxLength={100}
            value={values.fullName}
            required
            error={fieldErrors.fullName}
            onChange={(event) => updateField("fullName", event.target.value)}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Телефон"
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="+7 (999) 123-45-67"
              maxLength={30}
              value={values.phone}
              required
              error={fieldErrors.phone}
              onChange={(event) => updateField("phone", event.target.value)}
            />
            <Input
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              value={values.email}
              required
              error={fieldErrors.email}
              onChange={(event) => updateField("email", event.target.value)}
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="booking-comment"
              className="text-bark dark:text-sand block text-sm font-medium"
            >
              Комментарий{" "}
              <span className="text-bark-soft dark:text-sand/60 font-normal">(необязательно)</span>
            </label>
            <textarea
              id="booking-comment"
              name="comment"
              rows={4}
              maxLength={1000}
              value={values.comment}
              aria-invalid={fieldErrors.comment ? true : undefined}
              aria-describedby={fieldErrors.comment ? "booking-comment-error" : undefined}
              onChange={(event) => updateField("comment", event.target.value)}
              className={cn(
                "bg-surface text-bark placeholder:text-bark-soft focus-visible:outline-brand dark:bg-dark-card dark:text-sand w-full resize-y rounded-xl border px-3 py-2 text-base focus-visible:outline-2 focus-visible:outline-offset-2",
                fieldErrors.comment
                  ? "border-red-600 dark:border-red-500"
                  : "border-line-light dark:border-line-dark",
              )}
              placeholder="Укажите пожелания или вопросы"
            />
            {fieldErrors.comment ? (
              <p id="booking-comment-error" className="text-sm text-red-600 dark:text-red-400">
                {fieldErrors.comment}
              </p>
            ) : null}
            <p className="text-bark-soft dark:text-sand/60 text-right text-xs">
              {values.comment.length}/1000
            </p>
          </div>
        </div>
      ) : null}

      {currentStep === 3 ? (
        <div className="space-y-6">
          <section
            aria-labelledby="booking-review-heading"
            className="border-line-light bg-sand-warm dark:border-line-dark dark:bg-dark-card rounded-2xl border p-4 sm:p-5"
          >
            <h4
              id="booking-review-heading"
              className="text-bark dark:text-sand font-display text-lg font-bold"
            >
              Проверьте заявку
            </h4>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="bg-surface dark:bg-dark-bg rounded-xl p-3">
                <dt className="text-bark-soft dark:text-sand/70 text-sm">Что бронируете</dt>
                <dd className="text-bark dark:text-sand mt-1 font-medium">
                  {selectedOptions.map((option) => option.label).join(", ") || "Не выбрано"}
                </dd>
              </div>
              <div className="bg-surface dark:bg-dark-bg rounded-xl p-3">
                <dt className="text-bark-soft dark:text-sand/70 text-sm">Даты отдыха</dt>
                <dd className="text-bark dark:text-sand mt-1 font-medium">
                  {formatSummaryDate(values.checkIn)} — {formatSummaryDate(values.checkOut)}
                </dd>
              </div>
              <div className="bg-surface dark:bg-dark-bg rounded-xl p-3">
                <dt className="text-bark-soft dark:text-sand/70 text-sm">Гостей</dt>
                <dd className="text-bark dark:text-sand mt-1 font-medium">{values.guests}</dd>
              </div>
              <div className="bg-surface dark:bg-dark-bg rounded-xl p-3">
                <dt className="text-bark-soft dark:text-sand/70 text-sm">Контактное лицо</dt>
                <dd className="text-bark dark:text-sand mt-1 font-medium">{values.fullName}</dd>
                <dd className="text-bark-soft dark:text-sand/75 mt-1 text-sm">
                  {values.phone} · {values.email}
                </dd>
              </div>
              {values.birthday ? (
                <div className="bg-surface dark:bg-dark-bg rounded-xl p-3 sm:col-span-2">
                  <dt className="text-bark-soft dark:text-sand/70 text-sm">Повод</dt>
                  <dd className="text-bark dark:text-sand mt-1 font-medium">День рождения</dd>
                </div>
              ) : null}
              {values.comment.trim() ? (
                <div className="bg-surface dark:bg-dark-bg rounded-xl p-3 sm:col-span-2">
                  <dt className="text-bark-soft dark:text-sand/70 text-sm">Комментарий</dt>
                  <dd className="text-bark dark:text-sand mt-1 whitespace-pre-wrap">
                    {values.comment}
                  </dd>
                </div>
              ) : null}
            </dl>
          </section>

          <Checkbox
            name="consent"
            checked={values.consent}
            aria-required="true"
            error={fieldErrors.consent}
            onChange={(event) => updateField("consent", event.target.checked)}
            label={
              <>
                Согласен(на) на обработку персональных данных в соответствии с{" "}
                <Link
                  href="/privacy"
                  className="text-brand-deep dark:text-brand-light font-medium underline underline-offset-2"
                >
                  Политикой конфиденциальности
                </Link>
                . <span className="text-red-600 dark:text-red-400">*</span>
              </>
            }
          />
        </div>
      ) : null}

      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor="booking-website">Оставьте это поле пустым</label>
        <input id="booking-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="border-line-light dark:border-line-dark space-y-3 border-t pt-3">
        <p className="text-bark-soft dark:text-sand/70 text-sm">
          <span className="text-red-600 dark:text-red-400">*</span> — обязательное поле. Для
          отправки заявки нужны объект размещения, даты, количество гостей, ФИО, телефон, email и
          согласие на обработку данных.
        </p>
        <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center sm:justify-between">
          {currentStep > 1 ? (
            <Button
              type="button"
              variant="secondary"
              className="h-12 w-full min-w-0 px-1 text-xs sm:w-auto sm:px-4 sm:text-sm"
              onClick={() => goToStep((currentStep - 1) as BookingStep)}
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Назад
            </Button>
          ) : (
            <span className="hidden sm:block" />
          )}
          {currentStep === 1 ? (
            <Button
              type="button"
              className="col-span-2 h-12 w-full px-3 text-sm whitespace-nowrap sm:col-span-1 sm:w-auto sm:px-4"
              disabled={isSubmitting}
              onClick={continueToContacts}
            >
              Далее
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          ) : currentStep === 2 ? (
            <Button
              type="button"
              aria-label="Проверить данные"
              className="h-12 w-full min-w-0 px-1 text-xs sm:w-auto sm:px-4 sm:text-sm"
              disabled={isSubmitting}
              onClick={continueToReview}
            >
              <span className="sm:hidden">Проверить</span>
              <span className="hidden sm:inline">Проверить данные</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          ) : (
            <Button
              type="submit"
              loading={isSubmitting}
              aria-label="Отправить заявку"
              aria-describedby={isDemoMode ? "booking-demo-submit-note" : undefined}
              disabled={isDemoMode}
              className="h-12 w-full min-w-0 px-1 text-xs sm:w-auto sm:px-4 sm:text-sm"
            >
              <span className="sm:hidden">Отправить</span>
              <span className="hidden sm:inline">Отправить заявку</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          )}
        </div>
        {isDemoMode ? (
          <p id="booking-demo-submit-note" className="text-bark-soft dark:text-sand/70 text-sm">
            Демонстрационный режим: отправка заявок отключена.
          </p>
        ) : null}
      </div>
    </form>
  );
}
