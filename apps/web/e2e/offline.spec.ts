import { expect, test } from "@playwright/test";

/*
 * I10 and RF-23 CA1: in airplane mode, without an account and without any pack cached, the help opens.
 * The service worker precaches the app shell on the first visit.
 */
test("offline, without account or pack: the shell opens and the help works (I10)", async ({ page, context }) => {
  await page.goto("/");
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller)), { timeout: 15_000 }).toBe(true);

  await context.setOffline(true);

  for (const path of ["/me", "/day/5", "/"]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
  const packs = await page.evaluate(async () => (await caches.keys()).filter((name) => name.includes("pack")));
  expect(packs).toEqual([]);

  await page.getByRole("button", { name: "Preciso de ajuda agora" }).click();
  const dialog = page.getByRole("dialog", { name: "Preciso de ajuda agora" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("link", { name: "Ligar para 188" })).toBeVisible();

  await page.goto("/me");
  await page.getByRole("button", { name: "Estou pensando em me machucar ou não quero mais viver" }).click();
  await expect(dialog).toBeVisible();

  await context.setOffline(false);
});
