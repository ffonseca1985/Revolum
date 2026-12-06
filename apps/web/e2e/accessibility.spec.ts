import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/** RNF-04: WCAG 2.2 AA, checked by axe on every screen created in E5. */
async function expectNoViolations(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(results.violations.map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.target.join(" ")).join(", ")}`)).toEqual([]);
}

for (const path of ["/", "/today", "/learn", "/tree", "/me", "/day/1", "/day/21", "/offline"]) {
  test(`axe: ${path}`, async ({ page }) => {
    await page.goto(path);
    await expectNoViolations(page);
  });
}

test("axe: help overlay, default and violence section", async ({ page }) => {
  await page.goto("/today");
  await page.getByRole("button", { name: "Preciso de ajuda agora" }).click();
  const dialog = page.getByRole("dialog", { name: "Preciso de ajuda agora" });
  await expect(dialog).toBeVisible();
  await expectNoViolations(page);
  await dialog.getByRole("button", { name: "Sofro violência ou tenho medo de alguém" }).click();
  await expect(dialog.getByText("O que acontece com você não é culpa sua.")).toBeVisible();
  await expectNoViolations(page);
});

test("axe: check-in reply", async ({ page }) => {
  await page.goto("/me");
  await page.getByRole("button", { name: "Mal", exact: true }).click();
  await expect(page.getByText("Obrigado por contar.")).toBeVisible();
  await expectNoViolations(page);
});
