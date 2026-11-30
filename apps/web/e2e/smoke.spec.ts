import { expect, test } from "@playwright/test";

test("home page opens and says Evolum is under construction", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle("Evolum");
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.getByRole("heading", { level: 1, name: "Evolum em construção" })).toBeVisible();
  await expect(page.getByRole("main")).toBeVisible();
});
