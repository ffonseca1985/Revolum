import { expect, test } from "@playwright/test";

const CHECK_IN_OPTIONS = ["Bem", "Mais ou menos", "Mal", "Estou pensando em me machucar ou não quero mais viver"];

/*
 * §8.9 item 6 and RF-24 CA3: tap every check-in option, open the help, force an error, and check that
 * no captured Sentry event contains the option texts or the word "ajuda".
 *
 * The client SDK only exists when the build has NEXT_PUBLIC_SENTRY_DSN. CI builds the E2E app with a
 * fake local DSN; the envelopes are intercepted here and never leave the machine.
 */
const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

test("Sentry events carry no check-in text and no help screen (§8.9)", async ({ page }) => {
  test.skip(!dsn, "Needs a build with NEXT_PUBLIC_SENTRY_DSN (CI sets a fake local one).");
  const envelopes: string[] = [];
  await page.route(/\/api\/\d+\/envelope\//, async (route) => {
    envelopes.push(route.request().postData() ?? "");
    await route.fulfill({ status: 200, body: "{}" });
  });

  await page.goto("/me");
  await expect.poll(() => page.evaluate(() => "__SENTRY__" in globalThis && Boolean((globalThis as { __SENTRY__?: object }).__SENTRY__))).toBe(true);

  for (const label of CHECK_IN_OPTIONS) {
    await page.getByRole("button", { name: label, exact: true }).click();
    const dialog = page.getByRole("dialog", { name: "Preciso de ajuda agora" });
    if (await dialog.isVisible()) await dialog.getByRole("button", { name: "Fechar" }).click();
  }
  await page.getByRole("button", { name: "Preciso de ajuda agora" }).click();

  await page.evaluate(() => {
    setTimeout(() => {
      throw new Error("e2e forced error");
    });
  });
  await expect.poll(() => envelopes.some((body) => body.includes("e2e forced error")), { timeout: 15_000 }).toBe(true);

  const all = envelopes.join("\n");
  for (const label of CHECK_IN_OPTIONS) expect(all).not.toContain(`"${label}"`);
  expect(all).not.toMatch(/machucar|Mais ou menos|ajuda|"user"/i);
});
