import { expect, test } from "@playwright/test";

test("home page renders the main sections and controls", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator('link[rel="icon"]')).toHaveAttribute(
    "href",
    "/images/brand/favicon-32.png",
  );
  await expect(
    page.getByRole("heading", { level: 1, name: "Клуб загородного отдыха" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "Как нас найти" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "Коттеджи" })).toBeVisible();
  await expect(page.getByRole("tab", { name: "Лето" })).toHaveAttribute("aria-selected", "true");

  await expect(page.getByRole("link", { name: "Выбрать коттедж" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Коттеджи", exact: true })).toBeVisible();
  await expect(page.getByLabel(/Переключить на/)).toBeVisible();
});

test("interactive controls use pointer cursors and center checkbox labels", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("tab", { name: "Лето" })).toHaveCSS("cursor", "pointer");
  await expect(page.getByRole("link", { name: "Выбрать коттедж" })).toHaveCSS("cursor", "pointer");

  await page.goto("/cottages/cottage-1");
  const calculatorCottage = page
    .locator('section[aria-labelledby="calculator-heading"] label:has(input[type="checkbox"])')
    .first();
  await expect(calculatorCottage).toHaveCSS("align-items", "center");
  await expect(calculatorCottage).toHaveCSS("cursor", "pointer");

  await page.goto("/booking");
  const bookingCottage = page.locator('label:has(input[name="objectIds"][value="cottage-1"])');
  await expect(bookingCottage).toHaveCSS("align-items", "center");
  await expect(bookingCottage).toHaveCSS("cursor", "pointer");
});

test("hero logo, title, and description center on mobile and stay left-aligned on desktop", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const hero = page.locator(".hero-copy");
  const title = hero.getByRole("heading", { level: 1 });
  const description = hero.locator("p").first();
  const logo = hero.locator("img").first();
  await expect(title).toHaveCSS("text-align", "center");
  await expect(description).toHaveCSS("text-align", "center");
  await expect(logo).toHaveCSS("height", "80px");

  const [heroBox, logoBox] = await Promise.all([hero.boundingBox(), logo.boundingBox()]);
  expect(heroBox).not.toBeNull();
  expect(logoBox).not.toBeNull();
  expect(
    Math.abs(logoBox!.x + logoBox!.width / 2 - (heroBox!.x + heroBox!.width / 2)),
  ).toBeLessThan(1);

  await page.setViewportSize({ width: 1280, height: 900 });
  await expect(title).toHaveCSS("text-align", "left");
  await expect(description).toHaveCSS("text-align", "left");
});

test("all page routes reveal content on load and disable animation for reduced motion", async ({
  page,
}) => {
  for (const route of [
    "/",
    "/cottages",
    "/cottages/cottage-1",
    "/services",
    "/services/banya-1",
    "/guest-info",
    "/contacts",
    "/holiday-prices",
    "/booking",
    "/rules",
    "/privacy",
  ]) {
    await page.goto(route);
    await expect(page.locator(".page-reveal-group > *").first()).toHaveCSS(
      "animation-name",
      "reveal-on-load",
    );
  }

  await page.goto("/cottages/cottage-1");
  const detailSection = page.locator(".load-reveal-group > header").first();
  await expect(detailSection).toHaveCSS("animation-name", "reveal-on-load");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".page-reveal-group > *").first()).toHaveCSS("animation-name", "none");
  await expect(detailSection).toHaveCSS("animation-name", "none");
  await expect(detailSection).toHaveCSS("opacity", "1");
  await page.getByRole("button", { name: "Показать все фотографии (23)" }).click();
  await expect(page.getByRole("button", { name: /Открыть фотографию:/ }).nth(4)).toHaveCSS(
    "animation-name",
    "none",
  );
  await page.getByRole("button", { name: "Входная группа" }).click();
  await expect(page.getByRole("button", { name: /Открыть фотографию:/ }).first()).toHaveCSS(
    "animation-name",
    "none",
  );
});

test("booking validation errors expand smoothly", async ({ page }) => {
  await page.goto("/booking");

  const enteringAnimation = page.evaluate(
    () =>
      new Promise<boolean>((resolve) => {
        const form = document.querySelector("form");
        if (!form) {
          resolve(false);
          return;
        }

        const observer = new MutationObserver(() => {
          const summary = form.querySelector(":scope > .grid");
          if (!summary) return;

          observer.disconnect();
          const timeout = window.setTimeout(() => resolve(false), 1000);
          summary.addEventListener(
            "transitionrun",
            (event) => {
              if (event instanceof TransitionEvent && event.propertyName === "grid-template-rows") {
                window.clearTimeout(timeout);
                resolve(true);
              }
            },
            { once: true },
          );
        });

        observer.observe(form, { childList: true, subtree: true });
      }),
  );

  await page.getByRole("button", { name: "Этап 2: Контакты" }).click();
  await expect(page.getByRole("alert").first()).toContainText(
    "Выберите коттедж или дополнительную услугу.",
  );
  expect(await enteringAnimation).toBe(true);
});

test("booking form preselects linked objects and submits a request", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  let submittedPayload: Record<string, unknown> | undefined;
  await page.route("**/api/booking", async (route) => {
    submittedPayload = route.request().postDataJSON() as Record<string, unknown>;
    await route.fulfill({
      status: 201,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        bookingId: "ZG-261121-ABC123",
        message: "Заявка принята. Мы свяжемся с вами.",
      }),
    });
  });

  await page.goto("/booking?object=cottage-2");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await expect(page.getByRole("heading", { level: 1, name: "Бронирование" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Содержание страницы" })).toHaveCount(0);
  const preselectedCottage = page.getByRole("checkbox", { name: "Коттедж №2" });
  await expect(preselectedCottage).toBeChecked();
  await expect(preselectedCottage).toHaveClass(/sr-only/);
  const preselectedCottageCard = page.locator("label").filter({ has: preselectedCottage });
  const checkmarkContent = await preselectedCottageCard
    .locator(".project-checkbox-indicator")
    .evaluate((element) => getComputedStyle(element, "::after").content);
  expect(checkmarkContent).toBe('"✓"');
  await expect(page.locator('input[type="date"][name="checkIn"]')).toHaveValue(/\d{4}-\d{2}-\d{2}/);
  await expect(page.locator('input[type="date"][name="checkOut"]')).toHaveValue(
    /\d{4}-\d{2}-\d{2}/,
  );
  const guestCount = page.getByRole("spinbutton", { name: "Количество гостей" });
  await expect(guestCount).toHaveValue("2");
  await expect(guestCount).toHaveCSS("appearance", "textfield");
  await page.getByRole("button", { name: "Этап 2: Контакты" }).click();
  await expect(page.getByLabel("ФИО")).toBeVisible();
  await expect
    .poll(() => page.locator("form").evaluate((form) => form.getBoundingClientRect().top))
    .toBeLessThan(140);
  await page.getByRole("button", { name: "Этап 1: Параметры отдыха" }).click();
  await expect(guestCount).toHaveValue("2");
  await page.getByRole("button", { name: "Этап 2: Контакты" }).click();
  await page.getByRole("button", { name: "Этап 1: Параметры отдыха" }).click();
  await page.getByRole("button", { name: "Увеличить количество гостей" }).click();
  await expect(guestCount).toHaveValue("3");
  await page.getByRole("button", { name: "Уменьшить количество гостей" }).click();
  await expect(guestCount).toHaveValue("2");

  await page.getByRole("button", { name: "Далее" }).click();
  await expect(page.getByLabel("ФИО")).toHaveAttribute("spellcheck", "false");
  await page.getByLabel("ФИО").fill("Анна Петрова");
  await page.getByLabel("Телефон").fill("+7 (999) 123-45-67");
  await page.getByLabel("Email").fill("anna@example.com");
  await page.getByRole("button", { name: "Проверить данные" }).click();
  await expect(page.getByRole("heading", { name: "Проверьте заявку" })).toBeVisible();
  await expect(page.getByText("Анна Петрова", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Назад" }).click();
  await expect(page.getByLabel("ФИО")).toHaveValue("Анна Петрова");
  await page.getByRole("button", { name: "Проверить данные" }).click();
  const consentCheckbox = page.locator('input[name="consent"]');
  await page
    .locator("label")
    .filter({ has: consentCheckbox })
    .click({ position: { x: 10, y: 10 } });
  await page.getByRole("button", { name: "Отправить заявку" }).click();

  const successHeading = page.getByRole("heading", { name: "Заявка отправлена" });
  await expect(successHeading).toBeVisible();
  await expect
    .poll(() => successHeading.evaluate((heading) => heading.getBoundingClientRect().top))
    .toBeLessThan(180);
  await expect(page.getByText("ZG-261121-ABC123")).toBeVisible();
  expect(submittedPayload).toMatchObject({
    fullName: "Анна Петрова",
    objectIds: ["cottage-2"],
    guests: 2,
    phone: "+7 (999) 123-45-67",
    email: "anna@example.com",
    consent: true,
    website: "",
  });
  expect(submittedPayload?.idempotencyKey).toEqual(expect.stringMatching(/^[0-9a-f-]{36}$/i));

  await page.goto("/booking?object=chan");
  await expect(page.locator('input[name="objectIds"][value="additional-services"]')).toBeChecked();
  await page.getByRole("button", { name: "Далее" }).click();
  await expect(page.getByLabel("Комментарий (необязательно)")).toHaveValue(
    "Интересует услуга «Чан».",
  );

  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/booking");
  const bookingSection = page.locator("#booking-request");
  const bookingBox = await bookingSection.boundingBox();
  expect(bookingBox).not.toBeNull();
  expect(bookingBox!.width).toBeLessThanOrEqual(769);
  expect(Math.abs(bookingBox!.x + bookingBox!.width / 2 - 640)).toBeLessThan(2);
});

test("booking step buttons stay disabled until required fields are valid", async ({ page }) => {
  await page.goto("/booking");

  const nextButton = page.getByRole("button", { name: "Далее" });
  await expect(nextButton).toBeDisabled();
  const cottageOne = page.getByRole("checkbox", { name: "Коттедж №1" });
  await page.locator("label").filter({ has: cottageOne }).click();
  await expect(nextButton).toBeEnabled();
  await nextButton.click();

  const reviewButton = page.getByRole("button", { name: "Проверить данные" });
  await expect(reviewButton).toBeDisabled();
  await page.getByLabel("ФИО").fill("Анна Петрова");
  await page.getByLabel("Телефон").fill("123");
  await page.getByLabel("Email").fill("anna@example.com");
  await expect(reviewButton).toBeDisabled();
  await page.getByLabel("Телефон").fill("+7 (999) 123-45-67");
  await page.getByLabel("Email").fill("invalid-email");
  await expect(reviewButton).toBeDisabled();
  await page.getByLabel("Email").fill("anna@example.com");
  await expect(reviewButton).toBeEnabled();
});

test("booking form preserves data and shows api field errors", async ({ page }) => {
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
  const cottageOne = page.getByRole("checkbox", { name: "Коттедж №1" });
  await page.locator("label").filter({ has: cottageOne }).click();
  await page.getByRole("button", { name: "Далее" }).click();
  await page.getByLabel("ФИО").fill("Анна Петрова");
  await page.getByLabel("Телефон").fill("+7 (999) 123-45-67");
  await page.getByLabel("Email").fill("anna@example.com");
  await page.getByRole("button", { name: "Проверить данные" }).click();
  const consentCheckbox = page.locator('input[name="consent"]');
  await page
    .locator("label")
    .filter({ has: consentCheckbox })
    .click({ position: { x: 10, y: 10 } });
  await page.getByRole("button", { name: "Отправить заявку" }).click();

  const phoneInput = page.getByLabel("Телефон");
  await expect(page.getByRole("alert").first()).toContainText(
    "Укажите корректный российский номер телефона.",
  );
  const phoneErrorId = await phoneInput.getAttribute("aria-describedby");
  expect(phoneErrorId).toBeTruthy();
  await expect(page.locator(`[id="${phoneErrorId}"]`)).toHaveText(
    "Укажите корректный российский номер телефона.",
  );
  await expect(phoneInput).toHaveValue("+7 (999) 123-45-67");
});

test("booking form is replaced with contact options when the booking service is unavailable", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/booking");
  const unavailableHeading = page.getByRole("heading", {
    name: "Форма бронирования временно не работает",
  });

  if (!(await unavailableHeading.isVisible())) {
    await page.route("**/api/booking", (route) =>
      route.fulfill({ status: 503, body: "Unavailable" }),
    );
    const cottageOne = page.getByRole("checkbox", { name: "Коттедж №1" });
    await page.locator("label").filter({ has: cottageOne }).click();
    await page.getByRole("button", { name: "Далее" }).click();
    await page.getByLabel("ФИО").fill("Анна Петрова");
    await page.getByLabel("Телефон").fill("+7 (999) 123-45-67");
    await page.getByLabel("Email").fill("anna@example.com");
    await page.getByRole("button", { name: "Проверить данные" }).click();
    const consentCheckbox = page.locator('input[name="consent"]');
    await page
      .locator("label")
      .filter({ has: consentCheckbox })
      .click({ position: { x: 10, y: 10 } });
    await page.getByRole("button", { name: "Отправить заявку" }).click();
  }

  await expect(unavailableHeading).toBeVisible();
  await expect
    .poll(() => unavailableHeading.evaluate((heading) => heading.getBoundingClientRect().top))
    .toBeLessThan(180);
  const status = page.getByRole("region", { name: "Заявка на бронирование" }).getByRole("status");
  const statusBackground = await status.evaluate(
    (element) => getComputedStyle(element).backgroundColor,
  );
  expect(statusBackground).not.toBe("rgba(0, 0, 0, 0)");
  await expect(status).toHaveCSS("border-top-width", "1px");
  await expect(status).toHaveCSS("flex-direction", "column");
  await expect(status).toHaveCSS("text-align", "left");
  const contactGroup = page.getByRole("group", { name: "Контактные каналы" });
  const callLink = contactGroup.getByRole("link", { name: "Позвонить" });
  const messengerLink = contactGroup.getByRole("link", { name: "Написать в мессенджер" });
  const callBox = await callLink.boundingBox();
  const messengerBox = await messengerLink.boundingBox();
  const contactGroupBox = await contactGroup.boundingBox();
  expect(callBox).not.toBeNull();
  expect(messengerBox).not.toBeNull();
  expect(contactGroupBox).not.toBeNull();
  if (callBox!.width + messengerBox!.width + 12 <= contactGroupBox!.width + 1) {
    expect(Math.abs(callBox!.y - messengerBox!.y)).toBeLessThan(2);
  } else {
    expect(messengerBox!.y).toBeGreaterThanOrEqual(callBox!.y + callBox!.height - 1);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await expect(callLink).toHaveAttribute("href", "tel:+79990000001");
  await expect(page.getByRole("link", { name: "Написать в мессенджер" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Что будет дальше" })).toHaveCount(0);
  await expect(page.getByLabel("ФИО")).toHaveCount(0);
});

test("desktop navigation is centered without overlapping the header actions", async ({ page }) => {
  for (const width of [1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");

    const navigation = page.getByRole("navigation", { name: "Основная навигация" });
    await expect(navigation).toBeVisible();

    const navigationBox = await navigation.boundingBox();
    const logoBox = await page.getByRole("link", { name: "На главную" }).boundingBox();
    const bookingBox = await page.getByRole("link", { name: "Забронировать" }).boundingBox();
    const themeBox = await page.getByRole("button", { name: /Переключить на/ }).boundingBox();

    expect(navigationBox).not.toBeNull();
    expect(logoBox).not.toBeNull();
    expect(bookingBox).not.toBeNull();
    expect(themeBox).not.toBeNull();

    const navigationCenter = navigationBox!.x + navigationBox!.width / 2;
    expect(Math.abs(navigationCenter - width / 2)).toBeLessThan(2);
    expect(navigationBox!.x).toBeGreaterThan(logoBox!.x + logoBox!.width);
    expect(navigationBox!.x + navigationBox!.width).toBeLessThan(
      Math.min(bookingBox!.x, themeBox!.x),
    );
  }
});

test("cottage detail filters its gallery, integrates the lightbox, and preselects its calculator", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/cottages/cottage-1");

  await expect(page.getByRole("heading", { level: 1, name: "Коттедж №1" })).toBeVisible();
  const desktopCategoryFilters = page.getByRole("group", { name: "Категории фотографий" });
  await expect(desktopCategoryFilters).toHaveCSS("display", "flex");
  const desktopFilterWidths = await desktopCategoryFilters.evaluate((element) => ({
    containerWidth: element.clientWidth,
    buttonWidths: [...element.querySelectorAll("button")].map(
      (button) => button.getBoundingClientRect().width,
    ),
  }));
  expect(
    desktopFilterWidths.buttonWidths.every(
      (width) => width < desktopFilterWidths.containerWidth / 2,
    ),
  ).toBe(true);
  await expect(
    page.getByText(
      "Уютный отдых у озера Таватуй. Подробности проживания и условия уточнит менеджер.",
    ),
  ).toBeVisible();
  await expect(
    page.getByText(
      "Пример списка для оформления страницы — фактическое оснащение коттеджа уточняется.",
    ),
  ).toBeVisible();
  await expect(page.locator("#cottage-included-heading").locator("xpath=../ul/li")).toHaveCount(6);
  const cottagePricing = page.locator("#cottage-pricing");
  await expect(cottagePricing).toContainText("Будни");
  await expect(cottagePricing).toContainText("Выходные");
  await expect(cottagePricing).toContainText("Залог");
  await expect(cottagePricing.locator("dd")).toHaveCount(3);
  await expect(page.getByRole("checkbox", { name: "Коттедж №1" })).toBeChecked();
  await expect(page.getByRole("link", { name: /Забронировать этот коттедж/ })).toHaveAttribute(
    "href",
    "/booking?object=cottage-1",
  );

  const cottageHero = page.locator("[data-cottage-hero]");
  const cottageHeroBox = await cottageHero.boundingBox();
  const cottageTitleBox = await page
    .getByRole("heading", { level: 1, name: "Коттедж №1" })
    .boundingBox();
  const cottagePricingBox = await cottagePricing.boundingBox();
  expect(cottageHeroBox?.width).toBeLessThanOrEqual(896);
  expect(cottageTitleBox).not.toBeNull();
  expect(cottageHeroBox).not.toBeNull();
  expect(cottagePricingBox).not.toBeNull();
  expect(cottageTitleBox!.y + cottageTitleBox!.height).toBeLessThanOrEqual(cottageHeroBox!.y);
  expect(cottagePricingBox!.x).toBeGreaterThanOrEqual(cottageHeroBox!.x + cottageHeroBox!.width);
  await cottageHero.click();
  const heroLightbox = page.getByRole("dialog", { name: "Просмотр фотографий" });
  await expect(heroLightbox).toBeVisible();
  await expect(heroLightbox.getByRole("img")).toHaveAttribute("alt", /фото 1/);
  await page.keyboard.press("Escape");
  await expect(heroLightbox).toBeHidden();

  const thumbnails = page.getByRole("button", { name: /Открыть фотографию:/ });
  await expect(thumbnails).toHaveCount(4);
  const showAllPhotos = page.getByRole("button", { name: "Показать все фотографии (23)" });
  await showAllPhotos.click();
  await expect(thumbnails).toHaveCount(23);
  await expect(thumbnails.nth(4)).toHaveCSS("animation-name", "photo-grid-enter-animation");
  await page.getByRole("button", { name: "Показать меньше" }).click();
  await expect(thumbnails.nth(4)).toHaveCSS("animation-name", "photo-grid-exit-animation");
  await expect(thumbnails).toHaveCount(4);

  await page.setViewportSize({ width: 390, height: 844 });
  const categoryFilters = page.getByRole("group", { name: "Категории фотографий" });
  await expect(categoryFilters).toHaveCSS("display", "grid");
  const filterDimensions = await categoryFilters.evaluate((element) => ({
    clientWidth: element.clientWidth,
    scrollWidth: element.scrollWidth,
    buttons: [...element.querySelectorAll("button")].map((button) => {
      const { left, right } = button.getBoundingClientRect();
      return { left, right };
    }),
  }));
  expect(filterDimensions.scrollWidth).toBe(filterDimensions.clientWidth);
  expect(filterDimensions.buttons).toHaveLength(5);
  expect(filterDimensions.buttons.every(({ left, right }) => left >= 0 && right <= 390)).toBe(true);

  const entranceFilter = page.getByRole("button", { name: "Входная группа" });
  await entranceFilter.click();
  await expect(entranceFilter).toHaveAttribute("aria-pressed", "true");
  await expect(thumbnails).toHaveCount(2);
  await expect(thumbnails.first()).toHaveCSS("animation-name", "photo-grid-enter-animation");
  await expect(thumbnails.nth(1)).toHaveCSS("animation-delay", "0.035s");
  await thumbnails.first().click();

  const lightbox = page.getByRole("dialog", { name: "Просмотр фотографий" });
  await expect(lightbox).toBeVisible();
  await expect(page.locator("#app-shell")).toHaveAttribute("inert", "");
  await expect(lightbox.getByRole("button", { name: "Закрыть просмотр фотографий" })).toBeFocused();
  await expect(lightbox.getByText("1 / 2")).toBeVisible();
  await expect(lightbox.getByText("Входная группа", { exact: true })).toHaveCSS(
    "font-size",
    "16px",
  );
  await expect(lightbox.getByText("1 / 2")).toHaveCSS("color", "rgb(255, 255, 255)");
  await expect(lightbox.getByTestId("lightbox-metadata")).toHaveClass(/bg-brand-dark\/85/);
  await expect(lightbox.getByRole("button", { name: "Закрыть просмотр фотографий" })).toHaveClass(
    /bg-black\/50/,
  );
  await expect(lightbox.getByRole("button", { name: "Следующее фото" })).toHaveClass(
    /bg-black\/50/,
  );

  await page.keyboard.press("ArrowRight");
  await expect(lightbox.getByText("2 / 2")).toBeVisible();
  await expect(lightbox.getByRole("img")).toHaveAttribute("alt", /фото 2/);
  await page.keyboard.press("Shift+Tab");
  await expect(lightbox.getByRole("button", { name: "Следующее фото" })).toBeFocused();
  await page.keyboard.press("Escape");

  await expect(lightbox).toBeHidden();
  await expect(thumbnails.first()).toBeFocused();
  await expect(page.locator("#app-shell")).not.toHaveAttribute("inert", "");
  expect(await page.locator("body").evaluate((element) => element.style.overflow)).toBe("");
});

test("desktop date pickers are large and mobile native controls match dark mode", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/booking");
  const checkInTrigger = page.getByRole("button", { name: /Дата заезда/ });
  await checkInTrigger.click();
  const calendar = page.getByRole("dialog", { name: "Выберите дату: дата заезда" });
  await expect(calendar).toBeVisible();
  const calendarBox = await calendar.boundingBox();
  expect(calendarBox?.width).toBeGreaterThanOrEqual(400);
  await page.keyboard.press("Escape");
  await expect(calendar).toBeHidden();

  await checkInTrigger.click();
  await calendar.locator("button[aria-pressed='true']").click();
  await expect(calendar).toBeHidden();

  await page.goto("/cottages");
  await page.locator("#calculator").scrollIntoViewIfNeeded();
  const cottageCheckInTrigger = page.getByRole("button", { name: /Заезд/ });
  await cottageCheckInTrigger.click();
  const cottageCalendar = page.getByRole("dialog", { name: "Выберите дату: заезд" });
  await expect(cottageCalendar).toBeVisible();
  const cottageCalendarBox = await cottageCalendar.boundingBox();
  expect(cottageCalendarBox?.y).toBeGreaterThanOrEqual(0);
  expect(cottageCalendarBox!.y + cottageCalendarBox!.height).toBeLessThanOrEqual(900);
  await page.keyboard.press("Escape");

  await page.setViewportSize({ width: 390, height: 844 });
  for (const route of ["/cottages", "/booking"]) {
    await page.goto(route);
    await page.locator("html").evaluate((element) => {
      element.classList.add("dark");
      element.dataset.theme = "dark";
    });
    await expect(page.locator('input[type="date"][name="checkIn"]')).toHaveCSS(
      "color-scheme",
      "dark",
    );
  }
});

test("cottage detail shows pricing beside the gallery and the calculator below", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/cottages/cottage-2");

  const mobileGeometry = await page.evaluate(() => {
    const viewportWidth = document.documentElement.clientWidth;
    return {
      viewportWidth,
      documentWidth: document.documentElement.scrollWidth,
      overflowingElements: Array.from(document.body.querySelectorAll<HTMLElement>("*"))
        .map((element) => {
          const rect = element.getBoundingClientRect();
          return {
            tag: element.tagName,
            id: element.id,
            className: typeof element.className === "string" ? element.className : "",
            left: Math.round(rect.left),
            right: Math.round(rect.right),
            width: Math.round(rect.width),
          };
        })
        .filter(({ left, right }) => left < -1 || right > viewportWidth + 1)
        .slice(0, 8),
    };
  });
  expect(mobileGeometry.documentWidth, JSON.stringify(mobileGeometry)).toBeLessThanOrEqual(
    mobileGeometry.viewportWidth,
  );

  const characteristics = page.locator("#cottage-characteristics");
  const calculator = page.locator("#cottage-calculator");
  const pricing = page.locator("#cottage-pricing");
  const contact = page.locator("#cottage-contact");
  const cottageGrid = calculator.locator("fieldset > div");
  expect(
    await cottageGrid.evaluate(
      (element) => getComputedStyle(element).gridTemplateColumns.split(" ").length,
    ),
  ).toBe(2);
  await expect(pricing.getByRole("heading", { name: "Стоимость и условия" })).toBeVisible();
  await expect(characteristics).toBeVisible();

  const characteristicsBox = await characteristics.boundingBox();
  const calculatorBox = await calculator.boundingBox();
  const pricingBox = await pricing.boundingBox();
  const contactBox = await contact.boundingBox();
  expect(characteristicsBox).not.toBeNull();
  expect(calculatorBox).not.toBeNull();
  expect(pricingBox).not.toBeNull();
  expect(contactBox).not.toBeNull();
  expect(calculatorBox!.y).toBeGreaterThan(contactBox!.y + contactBox!.height);
  expect(characteristicsBox!.y).toBeLessThan(calculatorBox!.y);
  expect(pricingBox!.y).toBeLessThan(calculatorBox!.y);

  await page.setViewportSize({ width: 1280, height: 900 });
  const desktopCalculatorBox = await calculator.boundingBox();
  const desktopCharacteristicsBox = await characteristics.boundingBox();
  const desktopPricingBox = await pricing.boundingBox();
  const desktopHeroBox = await page.locator("[data-cottage-hero]").boundingBox();
  expect(desktopCalculatorBox).not.toBeNull();
  expect(desktopCalculatorBox!.width).toBeGreaterThan(1100);
  expect(desktopCharacteristicsBox).not.toBeNull();
  expect(desktopPricingBox).not.toBeNull();
  expect(desktopHeroBox).not.toBeNull();
  expect(desktopPricingBox!.x).toBeGreaterThanOrEqual(desktopHeroBox!.x + desktopHeroBox!.width);
  expect(desktopCalculatorBox!.y).toBeGreaterThan(desktopHeroBox!.y);
  const calculatorWidget = calculator.locator('section[aria-labelledby="calculator-heading"]');
  const calculatorControlsBox = await calculatorWidget.locator("fieldset").boundingBox();
  const calculatorResultBox = await calculatorWidget
    .locator(".calculator-result-update")
    .boundingBox();
  expect(calculatorControlsBox).not.toBeNull();
  expect(calculatorResultBox).not.toBeNull();
  expect(calculatorResultBox!.x).toBeGreaterThanOrEqual(
    calculatorControlsBox!.x + calculatorControlsBox!.width,
  );
  const desktopContactBox = await contact.boundingBox();
  const contactDescriptionBox = await contact.locator("p").boundingBox();
  const contactBookingBox = await contact
    .getByRole("link", { name: /Забронировать этот коттедж/ })
    .boundingBox();
  expect(desktopContactBox).not.toBeNull();
  expect(contactDescriptionBox).not.toBeNull();
  expect(contactBookingBox).not.toBeNull();
  expect(desktopContactBox!.width).toBeGreaterThan(1000);
  expect(contactBookingBox!.y).toBeGreaterThanOrEqual(
    contactDescriptionBox!.y + contactDescriptionBox!.height,
  );
  expect(contactBookingBox!.x).toBe(contactDescriptionBox!.x);
  const sidebarCheckIn = calculator.getByRole("button", { name: /Заезд/ });
  await sidebarCheckIn.click();
  const sidebarCalendar = page.getByRole("dialog", { name: "Выберите дату: заезд" });
  await expect(sidebarCalendar).toBeVisible();
  const sidebarCalendarBox = await sidebarCalendar.boundingBox();
  expect(sidebarCalendarBox).not.toBeNull();
  expect(sidebarCalendarBox!.x).toBeGreaterThanOrEqual(0);
  expect(sidebarCalendarBox!.x + sidebarCalendarBox!.width).toBeLessThanOrEqual(1280);
  await page.keyboard.press("Escape");
});

test("calculator rows animate after selection and honor reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/cottages");

  const cottageGrid = page.locator("#calculator fieldset > div");
  expect(
    await cottageGrid.evaluate(
      (element) => getComputedStyle(element).gridTemplateColumns.split(" ").length,
    ),
  ).toBe(2);
  const result = page.locator("#calculator [aria-live='polite']");
  const emptyCalculatorPrompt = page.getByText(
    "Выберите коттедж, чтобы увидеть предварительный расчёт стоимости.",
  );
  await expect(emptyCalculatorPrompt).toBeVisible();
  const cottageOneCheckbox = page.getByRole("checkbox", { name: "Коттедж №1" });
  await page.locator("label").filter({ has: cottageOneCheckbox }).click();
  await expect(cottageOneCheckbox).toBeChecked();
  await expect(emptyCalculatorPrompt).toBeHidden();

  await expect(result).toHaveCSS("animation-name", "calculator-result-update-enter");
  await expect(result.locator(".calculator-result-row").first()).toHaveCSS(
    "animation-name",
    "calculator-result-row-enter",
  );
  await expect(result).toContainText("Базовая стоимость");
  await expect(result).toContainText("Итого");

  await page.emulateMedia({ reducedMotion: "reduce" });
  const cottageTwoCheckbox = page.getByRole("checkbox", { name: "Коттедж №2" });
  await page.locator("label").filter({ has: cottageTwoCheckbox }).click();
  await expect(cottageTwoCheckbox).toBeChecked();
  await expect(result).toHaveCSS("animation-name", "none");
  await expect(result.locator(".calculator-result-row").first()).toHaveCSS(
    "animation-name",
    "none",
  );
});

test("catalog cards show capacity, features, and prices and open their details", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/cottages");

  const cottage = page.getByRole("link", { name: "Коттедж №1", exact: true });
  await expect(cottage.getByText(/до \d+ чел\./)).toBeVisible();
  await expect(
    cottage.getByRole("list", { name: "Особенности" }).getByRole("listitem"),
  ).toHaveCount(4);
  await expect(cottage.getByText("19 000 ₽ / сутки")).toBeVisible();
  await expect(cottage.getByText("26 000 ₽ / сутки")).toBeVisible();
  await expect(cottage.getByText("Подробнее")).toHaveCount(0);
  await cottage.focus();
  await expect(cottage).toHaveCSS("outline-width", "2px");
  await cottage.press("Enter");
  await expect(page).toHaveURL(/\/cottages\/cottage-1$/);

  await page.goto("/services");
  const gazebo = page.getByRole("link", { name: "Беседка", exact: true });
  await expect(gazebo.getByText(/до \d+ чел\./)).toBeVisible();
  await expect(gazebo.getByText("4 000 ₽ / 10 ч")).toBeVisible();
  await expect(gazebo.getByText("8 000 ₽ / 10 ч")).toBeVisible();
  await expect(gazebo).not.toContainText(/пакет|краткое описание|подробнее/i);
  await gazebo.getByRole("img").click();
  await expect(page).toHaveURL(/\/services\/besedka$/);
});

test("services catalog shows all six services and request-only pricing", async ({ page }) => {
  await page.goto("/services");

  await expect(page.getByRole("heading", { level: 1, name: "Услуги клуба" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "Дополнительные услуги" })).toHaveCount(
    0,
  );
  await expect(page.getByRole("heading", { level: 3 })).toHaveCount(6);
  await expect(page.getByRole("link", { name: /SUP-борд/ })).toContainText("Цена по запросу");
  await expect(page.getByText("Всесезонно", { exact: true }).first()).toBeVisible();

  const html = page.locator("html");
  const initialTheme = await html.getAttribute("data-theme");
  await page.getByRole("button", { name: /Переключить на/ }).click();
  await expect.poll(() => html.getAttribute("data-theme")).not.toBe(initialTheme);
  await expect(page.getByRole("heading", { level: 3 })).toHaveCount(6);

  await page.setViewportSize({ width: 390, height: 844 });
  const geometry = await page.evaluate(() => ({
    viewportWidth: document.documentElement.clientWidth,
    documentWidth: document.documentElement.scrollWidth,
  }));
  expect(geometry.documentWidth).toBeLessThanOrEqual(geometry.viewportWidth);
});

test("service pages show provisional terms, a flat lightbox gallery, and booking CTA", async ({
  page,
}) => {
  const services = [
    { slug: "banya-1", name: "Баня №1", season: "Всесезонно" },
    { slug: "banya-2", name: "Баня №2", season: "Всесезонно" },
    { slug: "chan", name: "Чан", season: "Всесезонно" },
    { slug: "besedka", name: "Беседка", season: "Лето" },
    { slug: "palatka", name: "Палатка", season: "Лето" },
    { slug: "sup-board", name: "SUP-борд", season: "Лето" },
  ];

  for (const service of services) {
    const response = await page.goto(`/services/${service.slug}`);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: service.name })).toBeVisible();
    const serviceHero = await page.locator("[data-service-hero]").boundingBox();
    const servicePricing = await page
      .locator('section[aria-labelledby="service-pricing-heading"]')
      .boundingBox();
    const serviceCharacteristics = page.locator("[data-service-characteristics]");
    const serviceCharacteristicsBox = await serviceCharacteristics.boundingBox();
    const serviceHeadingLocator = page.getByRole("heading", { level: 1, name: service.name });
    const serviceHeading = await serviceHeadingLocator.boundingBox();
    const seasonBadge = page
      .locator("header")
      .filter({ has: serviceHeadingLocator })
      .getByText(service.season, { exact: true });
    const seasonBadgeBox = await seasonBadge.boundingBox();
    const galleryHeading = await page
      .getByRole("heading", { name: "Фотографии", exact: true })
      .boundingBox();
    expect(serviceHero).not.toBeNull();
    expect(serviceHero!.width).toBeGreaterThan(600);
    expect(serviceHero!.width).toBeLessThan(900);
    expect(serviceHero!.height).toBeLessThan(500);
    if (service.slug === "banya-1") {
      await page.getByRole("button", { name: /Открыть главное фото услуги/ }).click();
      const serviceLightbox = page.getByRole("dialog", { name: "Просмотр фотографий" });
      await expect(serviceLightbox).toBeVisible();
      await expect(serviceLightbox.getByRole("img")).toHaveAttribute("alt", /фото 1/);
      await page.keyboard.press("Escape");
      await expect(serviceLightbox).toBeHidden();
    }
    expect(serviceHeading).not.toBeNull();
    expect(seasonBadgeBox).not.toBeNull();
    expect(galleryHeading).not.toBeNull();
    expect(serviceHeading!.y).toBeLessThan(serviceHero!.y);
    expect(servicePricing).not.toBeNull();
    expect(servicePricing!.x).toBeGreaterThan(serviceHero!.x + serviceHero!.width);
    expect(Math.abs(servicePricing!.y - serviceHero!.y)).toBeLessThan(8);
    expect(serviceCharacteristicsBox).not.toBeNull();
    expect(serviceCharacteristicsBox!.x).toBe(servicePricing!.x);
    expect(serviceCharacteristicsBox!.y).toBeGreaterThan(
      servicePricing!.y + servicePricing!.height,
    );
    await expect(
      serviceCharacteristics.getByRole("heading", { name: "Характеристики" }),
    ).toBeVisible();
    await expect(serviceCharacteristics.locator("dl > div")).toHaveCount(4);
    const badgeGap = seasonBadgeBox!.x - (serviceHeading!.x + serviceHeading!.width);
    expect(badgeGap).toBeGreaterThanOrEqual(0);
    expect(badgeGap).toBeLessThanOrEqual(16);
    expect(
      Math.abs(
        seasonBadgeBox!.y +
          seasonBadgeBox!.height / 2 -
          (serviceHeading!.y + serviceHeading!.height / 2),
      ),
    ).toBeLessThan(8);
    expect(galleryHeading!.y).toBeGreaterThan(serviceHero!.y + serviceHero!.height);
    await expect(seasonBadge).toBeVisible();
    await expect(page.getByRole("heading", { name: "Стоимость и условия" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Предварительный расчёт" })).toHaveCount(0);
    await expect(
      page.getByRole("link", { name: "Забронировать вместе с коттеджем" }),
    ).toHaveAttribute("href", `/booking?object=${service.slug}`);
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/services/besedka");
  const mobileHero = await page.locator("[data-service-hero]").boundingBox();
  const mobileHeading = await page
    .getByRole("heading", { level: 1, name: "Беседка" })
    .boundingBox();
  expect(mobileHero).not.toBeNull();
  expect(mobileHero!.width).toBeGreaterThanOrEqual(350);
  expect(mobileHero!.width).toBeLessThanOrEqual(390);
  expect(mobileHero!.height).toBeGreaterThan(mobileHero!.width * 0.7);
  expect(mobileHero!.height).toBeLessThan(mobileHero!.width * 0.76);
  expect(mobileHeading).not.toBeNull();
  expect(mobileHeading!.y).toBeLessThan(mobileHero!.y);

  await page.goto("/services/banya-1");
  const photos = page.getByRole("button", { name: /Открыть фотографию:/ });
  await expect(photos).toHaveCount(7);
  await photos.first().click();

  const lightbox = page.getByRole("dialog", { name: "Просмотр фотографий" });
  await expect(lightbox).toBeVisible();
  await expect(lightbox.getByText("2 / 8")).toBeVisible();
  await expect(lightbox.getByRole("img")).toHaveAttribute("alt", /фото 2/);
  await page.keyboard.press("Escape");
  await expect(lightbox).toBeHidden();

  await page.setViewportSize({ width: 390, height: 844 });
  const geometry = await page.evaluate(() => ({
    viewportWidth: document.documentElement.clientWidth,
    documentWidth: document.documentElement.scrollWidth,
  }));
  expect(geometry.documentWidth).toBeLessThanOrEqual(geometry.viewportWidth);
});

test("guest info FAQ and table of contents are accessible and use confirmed copy", async ({
  page,
}) => {
  await page.goto("/guest-info");

  await expect(page.getByRole("heading", { level: 1, name: "Полезная информация" })).toBeVisible();
  const guestToc = page.getByRole("navigation", { name: "Содержание страницы" });
  await expect(guestToc).toBeVisible();
  await expect(guestToc.locator("ol")).not.toContainText(/\b0[1-9]\b/);
  const checkInQuestion = page.getByRole("button", { name: "Во сколько заезд и выезд?" });
  await expect(checkInQuestion).toHaveAttribute("aria-expanded", "false");
  await checkInQuestion.click();
  await expect(checkInQuestion).toHaveAttribute("aria-expanded", "true");
  const answer = page.locator("#faq-answer-faq-check-in");
  await expect(answer).toHaveAttribute("aria-hidden", "false");
  await expect(answer).toHaveCSS("transition-property", "grid-template-rows");
  await expect(page.getByText(/заезд в 18:00, выезд в 16:00/i)).toBeVisible();
  await expect(page.locator("body")).not.toContainText("TODO:");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await checkInQuestion.click();
  const transitionDurationMs = await answer.evaluate((element) => {
    const duration = getComputedStyle(element).transitionDuration.split(",")[0]?.trim() ?? "0s";
    const value = Number.parseFloat(duration);
    return duration.endsWith("ms") ? value : value * 1000;
  });
  expect(transitionDurationMs).toBeLessThanOrEqual(0.01);

  await page.getByRole("link", { name: "Способы оплаты" }).click();
  await expect(page).toHaveURL(/#payment-methods$/);
  await expect(page.getByRole("heading", { name: "Способы оплаты" })).toBeVisible();
});

test("contacts page copies the address, fills the scheme, and avoids duplicate contacts", async ({
  page,
}) => {
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/contacts");

  await expect(
    page.getByRole("heading", { level: 1, name: "Контакты и схема проезда" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Адрес офиса" })).toHaveCount(0);
  const photoPanel = page.getByTestId("brand-photo-panel");
  const heroCopy = page.getByTestId("contacts-hero-copy");
  const desktopPhotoBox = await photoPanel.boundingBox();
  const desktopHeroBox = await heroCopy.boundingBox();
  expect(desktopPhotoBox).not.toBeNull();
  expect(desktopHeroBox).not.toBeNull();
  expect(desktopPhotoBox!.x + desktopPhotoBox!.width).toBeLessThanOrEqual(desktopHeroBox!.x);

  const contactSection = page.locator("#contact-channels");
  const reviewsSection = page.locator("#reviews");
  const mapImage = page.getByRole("img", { name: /Схема расположения базы отдыха/ });
  await expect(mapImage).toBeVisible();
  const imageBox = await mapImage.boundingBox();
  const mapCardBox = await page.locator("#scheme .card-hover").boundingBox();
  expect(imageBox).not.toBeNull();
  expect(mapCardBox).not.toBeNull();
  expect(mapCardBox!.width).toBeLessThanOrEqual(896);
  expect(imageBox!.width).toBeGreaterThan(mapCardBox!.width - 3);
  await expect(page.getByRole("link", { name: "Скачать схему" })).toHaveAttribute(
    "href",
    "/images/map/map-scheme.webp",
  );
  await expect(page.getByRole("button", { name: "Открыть в Яндекс.Картах" })).toBeDisabled();
  await expect(page.getByRole("button", { name: "Построить маршрут" })).toBeDisabled();
  await expect(page.locator("iframe")).toHaveCount(0);
  await expect(page.locator("form")).toHaveCount(0);

  const addressButton = page.getByRole("button", { name: /Скопировать адрес базы/ });
  const addressCard = page.locator("#club-address .card-hover");
  const copyStatus = addressCard.getByRole("status");
  const initialCardBox = await addressCard.boundingBox();
  await expect(copyStatus).toHaveCount(0);
  await addressButton.click();
  await expect(copyStatus).toHaveText("Адрес скопирован");
  await expect(copyStatus).toHaveCSS("animation-name", "calculator-result-update-enter");
  const copiedCardBox = await addressCard.boundingBox();
  const statusBox = await copyStatus.boundingBox();
  expect(initialCardBox).not.toBeNull();
  expect(Math.abs(copiedCardBox!.height - initialCardBox!.height)).toBeLessThan(1);
  expect(statusBox).not.toBeNull();
  expect(Math.abs(statusBox!.x - copiedCardBox!.x)).toBeLessThan(20);
  expect(Math.abs(statusBox!.y - copiedCardBox!.y)).toBeLessThan(24);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "Свердловская область, Невьянский район, посёлок Калиново, оз. Таватуй",
  );
  await page.getByRole("heading", { name: "Схема проезда", exact: true }).click();
  await expect(copyStatus).toHaveCount(0);
  await expect(addressButton.locator("svg").last()).toHaveClass(/text-bark-soft/);

  const contacts = page.getByRole("group", { name: "Контактные каналы" });
  const callLink = contacts.getByRole("link", { name: "Позвонить" });
  const messengerLink = contacts.getByRole("link", { name: "Написать в мессенджер" });
  const emailLink = contacts.getByRole("link", { name: "info@zelenayagorka.pro" });
  const vkLabel = contacts.getByText("VK", { exact: true });
  const callBox = await callLink.boundingBox();
  const messengerBox = await messengerLink.boundingBox();
  const emailBox = await emailLink.boundingBox();
  const vkBox = await vkLabel.boundingBox();
  expect(callBox).not.toBeNull();
  expect(messengerBox).not.toBeNull();
  expect(emailBox).not.toBeNull();
  expect(vkBox).not.toBeNull();
  const desktopActionsBox = await contacts.boundingBox();
  expect(desktopActionsBox).not.toBeNull();
  const desktopActionsFitInOneRow =
    callBox!.width + messengerBox!.width + 12 <= desktopActionsBox!.width + 1;
  if (desktopActionsFitInOneRow) {
    expect(Math.abs(callBox!.y - messengerBox!.y)).toBeLessThan(2);
  } else {
    expect(messengerBox!.y).toBeGreaterThanOrEqual(callBox!.y + callBox!.height - 1);
  }
  const buttonsBottom = Math.max(
    callBox!.y + callBox!.height,
    messengerBox!.y + messengerBox!.height,
  );
  expect(emailBox!.y).toBeGreaterThanOrEqual(buttonsBottom - 1);
  expect(Math.abs(emailBox!.y - vkBox!.y)).toBeLessThan(2);
  await expect(contactSection.getByRole("link", { name: "info@zelenayagorka.pro" })).toHaveCount(1);
  await expect(contactSection.getByRole("link", { name: /^\+7 999/ })).toHaveCount(3);
  await expect(contactSection.getByRole("link", { name: "+7 999 000-00-01" })).toHaveCount(1);
  await expect(contacts.getByText("VK", { exact: true })).toHaveAttribute(
    "title",
    "Ссылка на страницу VK уточняется",
  );
  await expect(reviewsSection.getByText(/Ссылки на страницы клуба и отзывы/)).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Содержание страницы" })).toHaveCount(0);

  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  const mobilePhotoBox = await photoPanel.boundingBox();
  const mobileHeroBox = await heroCopy.boundingBox();
  expect(mobilePhotoBox).not.toBeNull();
  expect(mobileHeroBox).not.toBeNull();
  expect(mobilePhotoBox!.y).toBeGreaterThan(mobileHeroBox!.y + mobileHeroBox!.height - 1);

  const mobileCallBox = await callLink.boundingBox();
  const mobileMessengerBox = await messengerLink.boundingBox();
  const mobileActionsBox = await contacts.boundingBox();
  expect(mobileCallBox).not.toBeNull();
  expect(mobileMessengerBox).not.toBeNull();
  expect(mobileActionsBox).not.toBeNull();
  const mobileActionsFitInOneRow =
    mobileCallBox!.width + mobileMessengerBox!.width + 12 <= mobileActionsBox!.width + 1;
  if (mobileActionsFitInOneRow) {
    expect(Math.abs(mobileCallBox!.y - mobileMessengerBox!.y)).toBeLessThan(2);
  } else {
    expect(mobileMessengerBox!.y).toBeGreaterThanOrEqual(
      mobileCallBox!.y + mobileCallBox!.height - 1,
    );
  }
  const mobileEmailBox = await emailLink.boundingBox();
  const mobileVkBox = await vkLabel.boundingBox();
  expect(mobileEmailBox).not.toBeNull();
  expect(mobileVkBox).not.toBeNull();
  expect(Math.abs(mobileEmailBox!.y - mobileVkBox!.y)).toBeLessThan(2);
  await expect(page.locator("body")).not.toContainText("TODO:");
});

test("holiday prices clearly label development mock periods", async ({ page }) => {
  await page.goto("/holiday-prices");

  await expect(page.getByRole("heading", { level: 1, name: "Праздничные тарифы" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Содержание страницы" })).toHaveCount(0);
  await expect(page.getByText(/Тестовые периоды для разработки/)).toBeVisible();
  await expect(page.getByRole("heading", { name: /Новогодние каникулы/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Базовые тарифы коттеджей" })).toBeVisible();

  const specialPeriods = page.locator("#special-periods");
  await expect(specialPeriods).toContainText("Коттедж №1");
  await expect(specialPeriods).toContainText("Коттедж №2");
  await expect(specialPeriods).toContainText("+10% к базовым тарифам");
  await expect(specialPeriods).toContainText("20 900 ₽");
  await expect(specialPeriods).toContainText("16 500 ₽");
  await expect(specialPeriods).not.toContainText("19 000 ₽");
  await expect(specialPeriods).not.toContainText("26 000 ₽");
  await expect(specialPeriods).not.toContainText("10 000 ₽");
  await expect(specialPeriods).not.toContainText("15 000 ₽");
  await expect(specialPeriods).toContainText("Предоплата 50% · невозвратная");
  await expect(specialPeriods.getByText("Предоплата 50% · невозвратная")).toHaveCount(2);
  const newYearOffer = specialPeriods
    .locator(".card-hover")
    .filter({ hasText: "Новогодние каникулы" });
  const firstCottageOffer = await newYearOffer
    .getByRole("heading", { level: 4, name: "Коттедж №1" })
    .boundingBox();
  const secondCottageOffer = await newYearOffer
    .getByRole("heading", { level: 4, name: "Коттедж №2" })
    .boundingBox();
  expect(firstCottageOffer).not.toBeNull();
  expect(secondCottageOffer).not.toBeNull();
  expect(secondCottageOffer!.y).toBeGreaterThan(firstCottageOffer!.y);

  const baseRates = page.locator("#base-rates");
  await expect(baseRates).toContainText("19 000 ₽");
  await expect(baseRates).toContainText("/ сутки");
  await expect(baseRates).not.toContainText("/ ночь");
  await expect(page.locator("body")).not.toContainText("TODO:");
});

test("rules and privacy pages show all sections without unresolved TODOs", async ({ page }) => {
  await page.goto("/rules");

  await expect(page.getByRole("heading", { level: 1, name: "Правила проживания" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Заезд и выезд" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Ограничения и штрафы" })).toBeVisible();
  await expect(page.getByRole("link", { name: "политике конфиденциальности" })).toBeVisible();
  await expect(page.locator("body")).not.toContainText("TODO:");

  await page.goto("/privacy");
  await expect(
    page.getByRole("heading", { level: 1, name: "Политика конфиденциальности" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Состав данных" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Отзыв согласия" })).toBeVisible();
  await expect(
    page.getByText("Заявки отправляются на email компании и не хранятся в базе сайта.", {
      exact: true,
    }),
  ).toBeVisible();
  await expect(page.locator("body")).not.toContainText("TODO:");
});

test("information pages fit mobile viewports and support theme changes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });

  for (const route of ["/guest-info", "/contacts", "/holiday-prices", "/rules", "/privacy"]) {
    await page.goto(route);
    const geometry = await page.evaluate(() => ({
      viewportWidth: document.documentElement.clientWidth,
      documentWidth: document.documentElement.scrollWidth,
    }));
    expect(geometry.documentWidth, route).toBeLessThanOrEqual(geometry.viewportWidth);

    if (route === "/guest-info") {
      const tableOfContents = page.getByRole("navigation", { name: "Содержание страницы" });
      const tocList = tableOfContents.locator("ol");
      await expect(tableOfContents).toBeVisible();
      await expect(tocList).toHaveCSS("display", "block");
      expect(await tocList.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(
        true,
      );
    }
  }

  const html = page.locator("html");
  const initialTheme = await html.getAttribute("data-theme");
  await page.getByRole("button", { name: /Переключить на/ }).click();
  await expect.poll(() => html.getAttribute("data-theme")).not.toBe(initialTheme);
  await expect(
    page.getByRole("heading", { level: 1, name: "Политика конфиденциальности" }),
  ).toBeVisible();
});

test("unknown service slug returns 404", async ({ page }) => {
  const response = await page.goto("/services/not-a-service");
  expect(response?.status()).toBe(404);
});

test("unknown cottage slug returns 404", async ({ page }) => {
  const response = await page.goto("/cottages/not-a-cottage");
  expect(response?.status()).toBe(404);
});

test("unknown routes show branded 404 and contact actions", async ({ page }) => {
  const response = await page.goto("/not-a-route");

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1, name: "Страница не найдена" })).toBeVisible();
  await expect(
    page.locator("#main-content").getByRole("link", { name: "На главную" }),
  ).toHaveAttribute("href", "/");
  await expect(page.getByRole("link", { name: "Позвонить" })).toHaveAttribute("href", /^tel:/);
  await expect(
    page.locator("#main-content").getByRole("link", { name: "Написать в MAX" }),
  ).toHaveAttribute("href", "https://web.max.ru/");
});

test("hero loads only the active theme and viewport image", async ({ browser }) => {
  const variants = [
    {
      width: 1440,
      height: 900,
      theme: "light",
      image: "hero-light.avif",
      objectPosition: "50% 0%",
      scrimAlpha: "0.82",
    },
    {
      width: 1440,
      height: 900,
      theme: "dark",
      image: "hero-dark.avif",
      objectPosition: "50% 50%",
      scrimAlpha: "0.88",
    },
    {
      width: 390,
      height: 844,
      theme: "light",
      image: "hero-light-mobile.avif",
      objectPosition: "50% 50%",
      scrimAlpha: "0.75",
    },
    {
      width: 390,
      height: 844,
      theme: "dark",
      image: "hero-dark-mobile.avif",
      objectPosition: "50% 50%",
      scrimAlpha: "0.9",
    },
  ] as const;

  for (const variant of variants) {
    const context = await browser.newContext({
      viewport: { width: variant.width, height: variant.height },
    });
    const page = await context.newPage();
    const heroRequests: Array<{ path: string; bytes: number }> = [];

    await page.addInitScript((theme) => localStorage.setItem("zg-theme", theme), variant.theme);
    page.on("response", (response) => {
      const url = new URL(response.url());
      if (/^\/images\/hero\/hero-(light|dark)(-mobile)?\.avif$/.test(url.pathname)) {
        heroRequests.push({
          path: url.pathname,
          bytes: Number(response.headers()["content-length"] ?? 0),
        });
      }
    });

    await page.goto("/", { waitUntil: "load" });
    const activeHero = page.locator(".hero-interactive picture:visible img");
    const heroPreload = page.locator('link[rel="preload"][as="image"][type="image/avif"]');
    await expect(heroPreload).toHaveAttribute("href", `/images/hero/${variant.image}`);
    await expect(activeHero).toHaveCount(1);
    await expect(activeHero).toHaveCSS("object-position", variant.objectPosition);
    const scrim = await page
      .locator(".hero-scrim")
      .evaluate((element) => getComputedStyle(element).backgroundImage);
    expect(scrim).toContain(variant.scrimAlpha);
    if (variant.width >= 1024) {
      const heroBox = await page.locator(".hero-interactive").boundingBox();
      expect(heroBox).not.toBeNull();
      expect(heroBox!.height).toBeGreaterThanOrEqual(variant.height * 0.8 - 1);
      expect(heroBox!.height).toBeLessThan(variant.height * 0.8 + 1);
    }
    await expect(activeHero).toHaveAttribute("loading", "lazy");
    await expect(activeHero).toHaveAttribute("fetchpriority", "high");
    await expect
      .poll(() => activeHero.evaluate((image: HTMLImageElement) => image.naturalWidth))
      .toBeGreaterThan(0);
    await expect.poll(() => heroRequests.length).toBe(1);
    expect(heroRequests[0]?.path).toBe(`/images/hero/${variant.image}`);
    expect(heroRequests[0]?.bytes).toBeGreaterThan(0);
    expect(heroRequests[0]?.bytes).toBeLessThanOrEqual(variant.width >= 1024 ? 800_000 : 500_000);

    await context.close();
  }
});

test("primary cottage action opens the catalog and calculator", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Выбрать коттедж" }).click();

  await expect(page).toHaveURL("http://127.0.0.1:3100/cottages");
  await expect(
    page.getByRole("heading", { level: 1, name: "Коттеджи у озера Таватуй" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Предварительный расчёт" })).toBeVisible();
});

test("hero and brand marks scale correctly across themes and mobile menu", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("picture:visible")).toHaveCount(1);
  const heroLogo = await page.locator(".relative.z-10 img[alt='Зелёная Горка']").boundingBox();
  const footerLogo = await page.locator("footer img[alt='Зелёная Горка']").boundingBox();
  expect(heroLogo?.width).toBeGreaterThanOrEqual(270);
  expect(footerLogo?.width).toBeGreaterThanOrEqual(210);

  await page.getByRole("button", { name: /Переключить на/ }).click();
  await expect(page.locator("picture:visible")).toHaveCount(1);

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator("picture:visible")).toHaveCount(1);
  const mobileHero = await page.locator(".hero-interactive").boundingBox();
  const mobileHeroLogo = await page.locator(".hero-copy img").boundingBox();
  expect((mobileHeroLogo?.y ?? 0) - (mobileHero?.y ?? 0)).toBeLessThan(100);

  const html = page.locator("html");
  const mobileThemeButton = page.getByRole("button", { name: /Переключить на/ });
  const mobileThemeBefore = await html.getAttribute("data-theme");
  const themeButtonBox = await mobileThemeButton.boundingBox();
  const menuButton = page.getByRole("button", { name: "Открыть меню" });
  const menuButtonBox = await menuButton.boundingBox();
  await expect(mobileThemeButton).toBeVisible();
  expect(Math.abs((themeButtonBox?.y ?? 0) - (menuButtonBox?.y ?? 0))).toBeLessThan(2);
  expect((themeButtonBox?.x ?? 0) + (themeButtonBox?.width ?? 0)).toBeLessThanOrEqual(
    menuButtonBox?.x ?? 0,
  );
  await mobileThemeButton.click();
  await expect.poll(() => html.getAttribute("data-theme")).not.toBe(mobileThemeBefore);

  await menuButton.click();
  const mobileDialog = page.getByRole("dialog", { name: "Меню" });
  const menuLogo = await mobileDialog.locator("img[alt='Зелёная Горка']").boundingBox();
  expect(menuLogo?.width).toBeGreaterThanOrEqual(190);
  await expect(mobileDialog.getByRole("button", { name: /Переключить на/ })).toHaveCount(0);
});

test("hero mouse effects and theme-specific atmosphere respect reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/", { waitUntil: "networkidle" });

  const html = page.locator("html");
  const switchTheme = async (theme: "light" | "dark") => {
    if ((await html.getAttribute("data-theme")) !== theme) {
      await page.getByRole("button", { name: /Переключить на/ }).click();
    }
    await expect(html).toHaveAttribute("data-theme", theme);
  };

  await switchTheme("light");
  const hero = page.locator(".hero-interactive");
  await expect(hero).toHaveAttribute("data-interaction-ready", "true");
  await hero.hover({ position: { x: 180, y: 160 } });
  await expect(hero).toHaveAttribute("data-pointer-active", "true");
  expect(
    await hero.evaluate((element) => element.style.getPropertyValue("--hero-spot-x")),
  ).not.toBe("");
  const pointerOffsets = await hero.evaluate((element) => ({
    backX: Number.parseFloat(element.style.getPropertyValue("--hero-back-x")),
    frontX: Number.parseFloat(element.style.getPropertyValue("--hero-front-x")),
  }));
  expect(Math.abs(pointerOffsets.backX)).toBeLessThanOrEqual(3);
  expect(Math.abs(pointerOffsets.frontX)).toBeLessThanOrEqual(6);
  await expect
    .poll(() =>
      hero
        .locator(".hero-spotlight")
        .evaluate((element) => Number.parseFloat(getComputedStyle(element).opacity)),
    )
    .toBeCloseTo(0.65, 2);

  await expect
    .poll(() =>
      page
        .locator(".hero-cloud-track--slow")
        .evaluate((element) => getComputedStyle(element).animationName),
    )
    .toBe("hero-cloud-drift");
  await expect(page.locator(".hero-theme-light")).toBeVisible();
  await expect(page.locator(".hero-theme-dark")).toBeHidden();

  await switchTheme("dark");
  await expect(page.getByRole("link", { name: "Выбрать коттедж" })).toHaveCSS(
    "background-color",
    "rgb(62, 122, 46)",
  );
  await expect(page.locator(".hero-theme-light")).toBeHidden();
  await expect(page.locator(".hero-theme-dark")).toBeVisible();
  await expect
    .poll(() =>
      page
        .locator(".hero-star")
        .first()
        .evaluate((element) => getComputedStyle(element).animationName),
    )
    .toBe("hero-star-twinkle");

  await page.mouse.move(0, 0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await hero.hover({ position: { x: 220, y: 180 } });
  await expect(hero).toHaveAttribute("data-pointer-active", "false");
  await expect
    .poll(() =>
      page
        .locator(".hero-star")
        .first()
        .evaluate((element) => getComputedStyle(element).animationName),
    )
    .toBe("none");
});

test("season tabs animate cards and support keyboard navigation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");

  const summerTab = page.getByRole("tab", { name: "Лето" });
  await summerTab.focus();
  await summerTab.press("ArrowRight");

  const winterTab = page.getByRole("tab", { name: "Зима" });
  await expect(winterTab).toHaveAttribute("aria-selected", "true");
  await expect(winterTab).toBeFocused();
  await expect
    .poll(() =>
      page
        .locator("#season-panel .season-card-enter")
        .first()
        .evaluate((element) => getComputedStyle(element).animationName),
    )
    .toBe("reveal-on-load");
  await expect(page.locator("#season-panel .season-card-enter").first()).toHaveCSS(
    "animation-duration",
    "0.9s",
  );
});

test("content animates on page load but not on scroll and honors reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/", { waitUntil: "networkidle" });

  const cottageReveal = page.locator("#cottages .load-reveal").nth(1);
  await expect(cottageReveal).toHaveCSS("animation-name", "reveal-on-load");
  await page.waitForTimeout(1300);
  const animationBeforeScroll = await cottageReveal.evaluate((element) => {
    const [animation] = element.getAnimations();
    return { count: element.getAnimations().length, playState: animation?.playState };
  });
  expect(animationBeforeScroll).toEqual({ count: 1, playState: "finished" });

  await cottageReveal.scrollIntoViewIfNeeded();
  const animationAfterScroll = await cottageReveal.evaluate((element) => {
    const [animation] = element.getAnimations();
    return { count: element.getAnimations().length, playState: animation?.playState };
  });
  expect(animationAfterScroll).toEqual(animationBeforeScroll);

  await page.emulateMedia({ reducedMotion: "reduce" });
  const mapReveal = page.locator("#location .load-reveal").first();
  await expect(mapReveal).toHaveCSS("animation-name", "none");
  await expect(mapReveal).toHaveCSS("opacity", "1");
  await mapReveal.scrollIntoViewIfNeeded();
  await expect(mapReveal).toHaveCSS("animation-name", "none");

  const winterTab = page.getByRole("tab", { name: "Зима" });
  await winterTab.click();
  await expect(winterTab).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("#season-panel .season-card-enter").first()).toHaveCSS(
    "animation-name",
    "none",
  );
});

test("about and seasonal advantages adapt across themes and screen sizes", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  const html = page.locator("html");
  const switchTheme = async (theme: "light" | "dark") => {
    if ((await html.getAttribute("data-theme")) !== theme) {
      await page.getByRole("button", { name: /Переключить на/ }).click();
    }
    await expect(html).toHaveAttribute("data-theme", theme);
  };

  await expect(page.getByRole("heading", { level: 2, name: "О клубе" })).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "Сезонные преимущества" }),
  ).toBeVisible();

  const about = page.locator("#about");
  const panel = page.locator("#season-panel");
  const gridColumnCount = async (element: typeof about) =>
    element.evaluate((node) => getComputedStyle(node).gridTemplateColumns.split(" ").length);

  await expect.poll(() => gridColumnCount(about.locator(":scope > div"))).toBe(2);
  await expect.poll(() => gridColumnCount(panel)).toBe(4);
  await expect(about.locator(":scope > div")).toHaveCSS("text-align", "left");
  await expect(page.locator(".hero-copy h1")).toHaveCSS("text-align", "start");
  await expect(about).toHaveCSS("background-color", "rgb(255, 255, 255)");

  await switchTheme("dark");
  await expect(about).toHaveCSS("background-color", "rgb(42, 42, 42)");
  await expect(page.locator("#advantages")).toHaveCSS("background-color", "rgb(26, 26, 26)");

  await page.setViewportSize({ width: 390, height: 844 });
  await expect.poll(() => gridColumnCount(about.locator(":scope > div"))).toBe(1);
  await expect.poll(() => gridColumnCount(panel)).toBe(2);
  await expect(page.locator(".hero-copy h1")).toHaveCSS("text-align", "start");
  await expect(about.locator(":scope > div")).toHaveCSS("text-align", "center");
  await expect(page.locator("#advantages-title")).toHaveCSS("text-align", "center");
  await expect(page.locator("#season-panel > div > div").first()).toHaveCSS("text-align", "center");
  await expect(page.getByRole("tab", { name: "Лето" })).toHaveCSS("justify-content", "center");
  expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(
    false,
  );
});
