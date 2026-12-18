import { mkdirSync } from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";

import { createDatabase } from "@/lib/db";
import { createDuplicateFingerprint } from "@/lib/spam";

type BookingFormValues = {
  fullName: string;
  phone: string;
  email: string;
};

const CHECK_IN = "2030-01-10";
const CHECK_OUT = "2030-01-12";
const ANTISPAM_DATABASE_PATH =
  process.env.ANTISPAM_DB_PATH ?? path.join(process.cwd(), ".playwright-e2e", "antispam.sqlite");
const DUPLICATE_SECRET = "playwright-only-duplicate-secret";

async function fillBookingForm(page: Page, values: BookingFormValues): Promise<void> {
  await page.setViewportSize({ width: 390, height: 844 });
  const cottageOne = page.getByRole("checkbox", { name: "Коттедж №1" });
  await page
    .locator("label")
    .filter({ has: cottageOne })
    .click({ position: { x: 10, y: 10 } });
  await page.locator('input[name="checkIn"]').fill(CHECK_IN);
  await page.locator('input[name="checkOut"]').fill(CHECK_OUT);
  await page.getByRole("button", { name: "Далее" }).click();
  await page.getByLabel("ФИО").fill(values.fullName);
  await page.getByLabel("Телефон").fill(values.phone);
  await page.getByLabel("Email").fill(values.email);
  await page.getByRole("button", { name: "Проверить данные" }).click();

  const consentCheckbox = page.locator('input[name="consent"]');
  await page
    .locator("label")
    .filter({ has: consentCheckbox })
    .click({ position: { x: 10, y: 10 } });
}

async function submitBookingForm(page: Page): Promise<void> {
  await page.getByRole("button", { name: "Отправить заявку" }).click();
}

function readAntispamCounts(): { idempotency: number; duplicates: number } {
  const database = createDatabase(ANTISPAM_DATABASE_PATH);

  try {
    const idempotency = database.prepare("SELECT COUNT(*) AS count FROM idempotency").get() as {
      count: number;
    };
    const duplicates = database.prepare("SELECT COUNT(*) AS count FROM duplicates").get() as {
      count: number;
    };

    return { idempotency: idempotency.count, duplicates: duplicates.count };
  } finally {
    database.close();
  }
}

function seedPendingDuplicate(values: BookingFormValues): void {
  mkdirSync(path.dirname(ANTISPAM_DATABASE_PATH), { recursive: true });
  const fingerprint = createDuplicateFingerprint(
    {
      normalizedPhone: values.phone.replace(/\D/g, "").replace(/^7/, "+7"),
      sortedObjectIds: ["cottage-1"],
      checkIn: CHECK_IN,
      checkOut: CHECK_OUT,
      guests: 2,
      birthday: false,
      normalizedFullName: values.fullName.trim().replace(/\s+/g, " "),
      lowercasedEmail: values.email.trim().toLowerCase(),
    },
    DUPLICATE_SECRET,
  );
  if (!fingerprint) {
    throw new Error("Could not compute the test duplicate fingerprint");
  }
  const now = Date.now();
  const database = createDatabase(ANTISPAM_DATABASE_PATH);

  try {
    database
      .prepare(
        `
          INSERT INTO duplicates (
            fingerprint,
            status,
            booking_id,
            response_json,
            created_at,
            expires_at
          )
          VALUES (?, 'pending', NULL, '{}', ?, ?)
        `,
      )
      .run(fingerprint, now, now + 120_000);
  } finally {
    database.close();
  }
}

test.describe("booking form and API integration", () => {
  test.describe.configure({ mode: "serial" });

  test("sends the form payload to the real API and shows a successful response", async ({
    page,
  }) => {
    let submittedPayload: Record<string, unknown> | undefined;
    page.on("request", (request) => {
      if (new URL(request.url()).pathname === "/api/booking" && request.method() === "POST") {
        submittedPayload = request.postDataJSON() as Record<string, unknown>;
      }
    });

    await page.goto("/booking");
    await fillBookingForm(page, {
      fullName: "E2E Успешная заявка",
      phone: "+7 (999) 111-22-33",
      email: "success@example.com",
    });
    await submitBookingForm(page);

    await expect(page.getByRole("heading", { name: "Заявка отправлена" })).toBeVisible();
    await expect(page.getByText(/^ZG-\d{6}-[A-Z0-9]{6}$/)).toBeVisible();
    expect(Object.keys(submittedPayload ?? {}).sort()).toEqual(
      [
        "birthday",
        "checkIn",
        "checkOut",
        "comment",
        "consent",
        "email",
        "fullName",
        "guests",
        "idempotencyKey",
        "objectIds",
        "phone",
        "website",
      ].sort(),
    );
    expect(submittedPayload).toMatchObject({
      fullName: "E2E Успешная заявка",
      objectIds: ["cottage-1"],
      checkIn: CHECK_IN,
      checkOut: CHECK_OUT,
      guests: 2,
      phone: "+7 (999) 111-22-33",
      email: "success@example.com",
      consent: true,
      website: "",
    });
    expect(submittedPayload).not.toHaveProperty("calculatorSnapshot");
  });

  test("scrolls the validation summary into view on mobile and desktop", async ({ page }) => {
    for (const viewport of [
      { width: 390, height: 844 },
      { width: 1280, height: 800 },
    ]) {
      await page.setViewportSize(viewport);
      await page.goto("/booking");
      await page.getByRole("button", { name: "Далее" }).click();

      const summary = page
        .getByRole("alert")
        .filter({ hasText: "Проверьте форму: найдены ошибки" });
      await expect(summary).toBeVisible();
      const heading = page.getByRole("heading", { name: "Оставить заявку" });
      await expect
        .poll(() => heading.evaluate((element) => element.getBoundingClientRect().top))
        .toBeGreaterThan(60);
      await expect
        .poll(() => heading.evaluate((element) => element.getBoundingClientRect().top))
        .toBeLessThan(140);
      await expect
        .poll(() => summary.evaluate((element) => element.getBoundingClientRect().top))
        .toBeGreaterThan(100);
    }
  });

  test("keeps the required-fields note evenly spaced above the step buttons", async ({ page }) => {
    for (const viewport of [
      { width: 390, height: 844 },
      { width: 1280, height: 800 },
    ]) {
      await page.setViewportSize(viewport);
      await page.goto("/booking");

      const footer = page.locator("form > div").last();
      const note = footer.getByText(/обязательное поле/);
      await expect(note).toBeVisible();
      const spacing = await note.evaluate((element) => {
        const parent = element.parentElement;
        const button = parent?.querySelector("button");
        if (!parent || !button) throw new Error("Footer note or action button not found");
        return {
          dividerToNote: element.getBoundingClientRect().top - parent.getBoundingClientRect().top,
          noteToButton: button.getBoundingClientRect().top - element.getBoundingClientRect().bottom,
        };
      });

      expect(spacing.dividerToNote).toBeGreaterThanOrEqual(10);
      expect(spacing.dividerToNote).toBeLessThanOrEqual(15);
      expect(spacing.noteToButton).toBeGreaterThanOrEqual(10);
      expect(spacing.noteToButton).toBeLessThanOrEqual(15);
    }
  });

  test("shows required markers and validates fields as the user types", async ({ page }) => {
    await page.goto("/booking");
    await expect(page.getByText(/обязательное поле/)).toBeVisible();
    await expect(page.getByRole("button", { name: /Дата заезда\\*/ })).toBeVisible();

    await page.getByRole("button", { name: "Далее" }).click();
    await expect(page.locator("#booking-objects-error")).toBeVisible();
    const cottageOne = page.getByRole("checkbox", { name: "Коттедж №1" });
    await page
      .locator("label")
      .filter({ has: cottageOne })
      .click({ position: { x: 10, y: 10 } });
    await page.getByRole("button", { name: "Далее" }).click();

    const fullName = page.getByLabel("ФИО");
    const phone = page.getByLabel("Телефон");
    const email = page.getByLabel("Email");
    await fullName.fill("А");
    await phone.fill("12345");
    await email.fill("not-an-email");

    const fullNameError = fullName.locator("xpath=..").locator('[id$="-error"]');
    const phoneError = phone.locator("xpath=..").locator('[id$="-error"]');
    const emailError = email.locator("xpath=..").locator('[id$="-error"]');
    await expect(fullNameError).toBeVisible();
    await expect(phoneError).toBeVisible();
    await expect(emailError).toBeVisible();

    await fullName.fill("Иван Петров");
    await phone.fill("+7 (999) 123-45-67");
    await email.fill("ivan@example.com");
    await expect(fullNameError).toBeHidden();
    await expect(phoneError).toBeHidden();
    await expect(emailError).toBeHidden();
  });

  test("returns the honeypot fake success without creating an antispam record", async ({
    page,
  }) => {
    const antispamCountsBefore = readAntispamCounts();
    await page.goto("/booking");
    await fillBookingForm(page, {
      fullName: "E2E Honeypot Example",
      phone: "+7 (999) 222-33-44",
      email: "honeypot@example.com",
    });

    const honeypot = page.locator("#booking-website");
    await expect(honeypot).toHaveAttribute("tabindex", "-1");
    await expect(honeypot.locator("xpath=..")).toHaveAttribute("aria-hidden", "true");
    const honeypotBox = await honeypot.boundingBox();
    expect(honeypotBox).not.toBeNull();
    expect(honeypotBox!.x + honeypotBox!.width).toBeLessThanOrEqual(0);
    await honeypot.evaluate((element) => {
      (element as HTMLInputElement).value = "automated submission";
    });
    await submitBookingForm(page);

    await expect(page.getByRole("heading", { name: "Заявка отправлена" })).toBeVisible();
    await expect(page.getByText("ZG-REJECTED")).toBeVisible();
    expect(readAntispamCounts()).toEqual(antispamCountsBefore);
  });

  test("shows API validation errors and preserves entered values", async ({ page }) => {
    await page.route("**/api/booking", (route) =>
      route.fulfill({
        status: 400,
        contentType: "application/json",
        body: JSON.stringify({
          ok: false,
          error: "validation_error",
          fields: { phone: "Укажите корректный российский номер телефона." },
        }),
      }),
    );
    await page.goto("/booking");
    await fillBookingForm(page, {
      fullName: "E2E Validation Example",
      phone: "+7 (999) 555-66-77",
      email: "validation@example.com",
    });
    await submitBookingForm(page);

    await expect(
      page
        .locator('[id$="-error"]')
        .filter({ hasText: "Укажите корректный российский номер телефона." }),
    ).toBeVisible();
    await expect(page.getByLabel("ФИО")).toHaveValue("E2E Validation Example");
    await expect(page.getByLabel("Телефон")).toHaveValue("+7 (999) 555-66-77");
    await expect(page.getByLabel("Email")).toHaveValue("validation@example.com");
  });

  test("displays every structured API error, including server errors", async ({ page }) => {
    const errorCases = [
      {
        code: "validation_error",
        status: 400,
        message: "Проверьте данные в форме и попробуйте ещё раз.",
      },
      {
        code: "duplicate_request",
        status: 400,
        message: "Похожая заявка уже отправлена. Если это не так, свяжитесь с нами.",
      },
      {
        code: "too_many_requests",
        status: 429,
        message: "Получено слишком много заявок. Попробуйте отправить форму позже.",
      },
      {
        code: "email_send_failed",
        status: 502,
        message: "Не удалось отправить заявку. Попробуйте ещё раз или свяжитесь с нами.",
      },
      {
        code: "forbidden",
        status: 403,
        message: "Не удалось подтвердить запрос. Обновите страницу и попробуйте ещё раз.",
      },
      {
        code: "unsupported_media_type",
        status: 415,
        message: "Временно не удалось отправить заявку. Попробуйте позже или свяжитесь с нами.",
      },
      {
        code: "payload_too_large",
        status: 413,
        message: "Временно не удалось отправить заявку. Попробуйте позже или свяжитесь с нами.",
      },
      {
        code: "invalid_json",
        status: 400,
        message: "Временно не удалось отправить заявку. Попробуйте позже или свяжитесь с нами.",
      },
      {
        code: "internal_error",
        status: 500,
        message: "Временно не удалось отправить заявку. Попробуйте позже или свяжитесь с нами.",
      },
      {
        code: "method_not_allowed",
        status: 405,
        message: "Временно не удалось отправить заявку. Попробуйте позже или свяжитесь с нами.",
      },
      {
        code: "service_unavailable",
        status: 503,
        message: "Временно не удалось отправить заявку. Попробуйте позже или свяжитесь с нами.",
      },
    ] as const;
    let responseCase: (typeof errorCases)[number] = errorCases[0];

    await page.route("**/api/booking", (route) =>
      route.fulfill({
        status: responseCase.status,
        contentType: "application/json",
        body: JSON.stringify({
          ok: false,
          error: responseCase.code,
          message: "Internal stack trace and database details must not be rendered.",
        }),
      }),
    );
    await page.goto("/booking");
    await fillBookingForm(page, {
      fullName: "E2E API Error Example",
      phone: "+7 (999) 666-77-88",
      email: "api-errors@example.com",
    });

    for (const currentCase of errorCases) {
      responseCase = currentCase;
      await submitBookingForm(page);
      const alert = page.getByRole("region", { name: "Заявка на бронирование" }).getByRole("alert");
      await expect(alert).toContainText(currentCase.message);
      await expect(
        page.getByRole("heading", { name: "Форма бронирования временно не работает" }),
      ).toHaveCount(0);
      await expect(page.getByText(/Internal stack trace|database details/)).toHaveCount(0);
    }

    await expect(page.getByText("E2E API Error Example", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Назад" }).click();
    await expect(page.getByLabel("ФИО")).toHaveValue("E2E API Error Example");
    await expect(page.getByLabel("Телефон")).toHaveValue("+7 (999) 666-77-88");
  });

  test("shows duplicate-request feedback after an accepted request with the same fingerprint", async ({
    page,
  }) => {
    const values = {
      fullName: "E2E Duplicate Example",
      phone: "+7 (999) 444-55-66",
      email: "duplicate@example.com",
    };

    await page.goto("/booking");
    await fillBookingForm(page, values);
    await submitBookingForm(page);
    await expect(page.getByRole("heading", { name: "Заявка отправлена" })).toBeVisible();

    await page.goto("/booking");
    await fillBookingForm(page, values);
    await submitBookingForm(page);

    await expect(
      page.getByRole("region", { name: "Заявка на бронирование" }).getByRole("alert"),
    ).toContainText("Похожая заявка уже отправлена. Если это не так, свяжитесь с нами.");
    await expect(page.getByRole("heading", { name: "Проверьте заявку" })).toBeVisible();
    await expect(page.getByText(values.fullName, { exact: true })).toBeVisible();
  });

  test("shows too-many-requests feedback for an existing pending duplicate", async ({ page }) => {
    const values = {
      fullName: "E2E Pending Example",
      phone: "+7 (999) 333-44-44",
      email: "pending@example.com",
    };
    seedPendingDuplicate(values);

    await page.goto("/booking");
    await fillBookingForm(page, values);
    await submitBookingForm(page);

    await expect(
      page.getByRole("region", { name: "Заявка на бронирование" }).getByRole("alert"),
    ).toContainText("Получено слишком много заявок. Попробуйте отправить форму позже.");
    await expect(page.getByRole("heading", { name: "Проверьте заявку" })).toBeVisible();
    await expect(page.getByText(values.fullName, { exact: true })).toBeVisible();
  });
});
