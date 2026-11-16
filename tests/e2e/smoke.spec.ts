import { expect, test } from "@playwright/test";

test("home page renders the main sections and controls", async ({ page }) => {
  await page.goto("/");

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

test("hero loads only the active theme and viewport image", async ({ browser }) => {
  const variants = [
    { width: 1440, height: 900, theme: "light", image: "hero-light.avif" },
    { width: 1440, height: 900, theme: "dark", image: "hero-dark.avif" },
    { width: 390, height: 844, theme: "light", image: "hero-light-mobile.avif" },
    { width: 390, height: 844, theme: "dark", image: "hero-dark-mobile.avif" },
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
      if (url.pathname.startsWith("/images/hero/")) {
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

  await expect(page).toHaveURL("http://127.0.0.1:3000/cottages");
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
