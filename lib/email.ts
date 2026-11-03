import nodemailer from "nodemailer";
import { config } from "@/lib/config";
import { TIME_ZONE, getNights, parseDateISO } from "@/lib/dates";
import { normalizeRussianPhone } from "@/lib/phone";
import { maskPhoneForLog } from "@/lib/logger";
import { getCottageById } from "@/lib/data/cottages";
import { additionalServicesId, getServiceById } from "@/lib/data/services";

type TransportFactory = (
  options: Parameters<typeof nodemailer.createTransport>[0],
) => ReturnType<typeof nodemailer.createTransport>;

export type BookingEmailData = {
  bookingId: string;
  fullName: string;
  phone: string;
  email: string;
  objectIds: string[];
  checkIn: string;
  checkOut: string;
  guests: number;
  birthday: boolean;
  comment: string;
  consentVersion: string;
  submittedAt: Date;
};

export type BookingEmailMessage = {
  subject: string;
  text: string;
  html: string;
};

export type SendBookingEmailOptions = {
  dryRun?: boolean;
  transportFactory?: TransportFactory;
  timeoutMs?: number;
};

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => HTML_ESCAPES[character] ?? character);
}

function escapeMultilineHtml(value: string): string {
  return escapeHtml(value).replace(/\r?\n/g, "<br />");
}

function pad2(value: number): string {
  return value.toString().padStart(2, "0");
}

function formatDateShort(iso: string): string {
  const date = parseDateISO(iso);

  if (!date) {
    return iso;
  }

  return `${pad2(date.getUTCDate())}.${pad2(date.getUTCMonth() + 1)}`;
}

function formatDateFull(iso: string): string {
  const date = parseDateISO(iso);

  if (!date) {
    return iso;
  }

  return `${pad2(date.getUTCDate())}.${pad2(date.getUTCMonth() + 1)}.${date.getUTCFullYear()}`;
}

function formatSubmittedAt(date: Date): string {
  return new Intl.DateTimeFormat("ru-RU", {
    timeZone: TIME_ZONE,
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function formatPhoneForEmail(phone: string): string {
  const normalized = normalizeRussianPhone(phone);

  if (!normalized) {
    return phone;
  }

  const national = normalized.slice(2);

  return `+7 ${national.slice(0, 3)} ${national.slice(3, 6)}-${national.slice(6, 8)}-${national.slice(8, 10)}`;
}

export function formatObjectLabel(objectId: string): string {
  if (objectId === additionalServicesId) {
    return "Дополнительные услуги";
  }

  const cottage = getCottageById(objectId);

  if (cottage) {
    return cottage.name;
  }

  const service = getServiceById(objectId);

  if (service) {
    return service.name;
  }

  return objectId;
}

function formatSubjectObjects(labels: readonly string[]): string {
  if (labels.length === 0) {
    return "Объект не указан";
  }

  if (labels.length === 1) {
    return labels[0] ?? "Объект не указан";
  }

  return "Несколько объектов";
}

export function buildBookingEmailMessage(data: BookingEmailData): BookingEmailMessage {
  const labels = data.objectIds.map(formatObjectLabel);
  const nights = getNights(data.checkIn, data.checkOut) ?? 0;
  const maskedPhone = maskPhoneForLog(data.phone);
  const fullPhone = formatPhoneForEmail(data.phone);
  const comment = data.comment.trim() || "—";
  const birthday = data.birthday ? "да" : "нет";
  const softWarningLine =
    data.guests > 30 ? "Гостей больше 30 — подтвердить размещение с менеджером." : null;

  const subject =
    `Заявка ${data.bookingId} — ` +
    `${formatDateShort(data.checkIn)}–${formatDateShort(data.checkOut)} — ` +
    `${formatSubjectObjects(labels)} — ` +
    `${maskedPhone}`;

  const text = [
    "Заявка с сайта «Зелёная Горка»",
    "",
    `Номер заявки: ${data.bookingId}`,
    `Дата и время: ${formatSubmittedAt(data.submittedAt)}`,
    `ФИО: ${data.fullName}`,
    `Телефон: ${fullPhone}`,
    `Email: ${data.email}`,
    `Гостей: ${data.guests}`,
    `Заезд: ${formatDateFull(data.checkIn)}`,
    `Выезд: ${formatDateFull(data.checkOut)}`,
    `Ночей: ${nights}`,
    "Выбранные объекты:",
    ...(labels.length > 0 ? labels.map((label) => ` — ${label}`) : [" — —"]),
    `День рождения: ${birthday}`,
    "Комментарий:",
    comment,
    "Согласие на обработку ПДн: да",
    `Версия согласия: ${data.consentVersion}`,
    "",
    "Примечание:",
    "Предварительный расчёт с сайта не передаётся.",
    "Итоговую стоимость, спец-тарифы, предоплату и наличие мест подтверждает менеджер.",
    ...(softWarningLine ? ["", softWarningLine] : []),
  ]
    .join("\n")
    .replace(/\n{3,}/g, "\n\n");

  const objectListHtml =
    labels.length > 0
      ? labels.map((label) => `<li>${escapeHtml(label)}</li>`).join("")
      : "<li>—</li>";

  const html = [
    "<!doctype html>",
    '<html lang="ru">',
    "<body>",
    "<p>Заявка с сайта «Зелёная Горка»</p>",
    "<ul>",
    `<li><strong>Номер заявки:</strong> ${escapeHtml(data.bookingId)}</li>`,
    `<li><strong>Дата и время:</strong> ${escapeHtml(formatSubmittedAt(data.submittedAt))}</li>`,
    `<li><strong>ФИО:</strong> ${escapeHtml(data.fullName)}</li>`,
    `<li><strong>Телефон:</strong> ${escapeHtml(fullPhone)}</li>`,
    `<li><strong>Email:</strong> ${escapeHtml(data.email)}</li>`,
    `<li><strong>Гостей:</strong> ${escapeHtml(String(data.guests))}</li>`,
    `<li><strong>Заезд:</strong> ${escapeHtml(formatDateFull(data.checkIn))}</li>`,
    `<li><strong>Выезд:</strong> ${escapeHtml(formatDateFull(data.checkOut))}</li>`,
    `<li><strong>Ночей:</strong> ${escapeHtml(String(nights))}</li>`,
    "<li><strong>Выбранные объекты:</strong></li>",
    "</ul>",
    `<ul>${objectListHtml}</ul>`,
    "<ul>",
    `<li><strong>День рождения:</strong> ${escapeHtml(birthday)}</li>`,
    "</ul>",
    "<p><strong>Комментарий:</strong></p>",
    `<p>${escapeMultilineHtml(comment)}</p>`,
    "<p><strong>Согласие на обработку ПДн:</strong> да</p>",
    `<p><strong>Версия согласия:</strong> ${escapeHtml(data.consentVersion)}</p>`,
    "<p><strong>Примечание:</strong></p>",
    "<p>",
    "Предварительный расчёт с сайта не передаётся.<br />",
    "Итоговую стоимость, спец-тарифы, предоплату и наличие мест подтверждает менеджер.",
    "</p>",
    ...(softWarningLine ? [`<p>${escapeHtml(softWarningLine)}</p>`] : []),
    "</body>",
    "</html>",
  ].join("\n");

  return {
    subject,
    text,
    html,
  };
}

export async function sendBookingEmail(
  data: BookingEmailData,
  options: SendBookingEmailOptions = {},
): Promise<void> {
  const message = buildBookingEmailMessage(data);
  const dryRun = options.dryRun ?? config.emailDryRun;

  if (dryRun) {
    return;
  }

  const factory: TransportFactory =
    options.transportFactory ??
    ((transportOptions) => nodemailer.createTransport(transportOptions));

  const transportOptions = {
    host: config.smtp.host,
    port: config.smtp.port,
    secure: config.smtp.secure,
    auth: {
      user: config.smtp.user,
      pass: config.smtp.pass,
    },
    connectionTimeout: config.timeouts.connectionMs,
    greetingTimeout: config.timeouts.greetingMs,
    socketTimeout: config.timeouts.socketMs,
    pool: false,
    maxConnections: 1,
    txid: `zg-${data.bookingId}`,
  } as Parameters<typeof nodemailer.createTransport>[0];

  const transporter = factory(transportOptions);

  const mailOptions = {
    from: config.smtp.from,
    to: config.smtp.to,
    replyTo: data.email,
    subject: message.subject,
    text: message.text,
    html: message.html,
  };

  let send: Promise<unknown>;

  try {
    send = transporter.sendMail(mailOptions);
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }

    throw new Error("smtp_send_failed", { cause: error });
  }

  // Prevent unhandled rejection if SMTP settles after the total timeout.
  send.catch(() => {
    /* Intentionally ignored after timeout race. */
  });

  const timeoutMs = options.timeoutMs ?? config.timeouts.totalMs;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      reject(new Error("smtp_timeout"));
    }, timeoutMs);
  });

  try {
    await Promise.race([send, timeout]);
  } finally {
    if (timer !== undefined) {
      clearTimeout(timer);
    }
  }
}
