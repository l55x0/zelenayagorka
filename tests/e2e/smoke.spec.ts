import { expect, test } from "@playwright/test";

test("core layout loads on desktop", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1, name: "Зелёная Горка" })).toBeVisible();

  await expect(page.getByRole("link", { name: "Коттеджи" })).toBeVisible();
  await expect(page.getByLabel(/Переключить на/)).toBeVisible();
});
