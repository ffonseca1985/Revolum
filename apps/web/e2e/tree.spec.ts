import { expect, test } from "@playwright/test";
import { declareAndSkipOnboarding, playUntilEnd, readProfileStore, waitForOfflineReady, passDesert } from "./helpers";

/*
 * J5: the Árvore on the device. Needs a preview build (EVOLUM_INCLUDE_DRAFT=1): Day 1 is still draft.
 */

const list = (page: import("@playwright/test").Page) => page.getByRole("list", { name: "O que tem na sua árvore" });

test("J5 ready-when: offline, Tentei on the Day 1 mission grows a root that stays", async ({ page, context }) => {
  const posts: string[] = [];
  page.on("request", (request) => {
    if (request.method() !== "GET") posts.push(`${request.method()} ${request.url()}`);
  });

  await page.goto("/");
  await waitForOfflineReady(page);
  await context.setOffline(true);

  // RN-13: water before anything else.
  await page.goto("/tree");
  await expect(list(page).locator('[data-part="water"]')).toContainText("Água");
  await expect(page.getByTestId("tree-drawing").locator('[data-part="root"]')).toHaveCount(0);

  await page.goto("/");
  await page.getByRole("link", { name: "Experimentar uma situação" }).click();
  await declareAndSkipOnboarding(page);
  await passDesert(page);
  await page.getByRole("button", { name: "Começar a lição" }).click();
  await playUntilEnd(page);
  await page.getByRole("button", { name: "Ver a missão" }).click();
  await expect(page.getByRole("heading", { name: "Missão do Dia" })).toBeVisible();
  await page.getByRole("button", { name: "Tentei" }).click();
  // The mark is written on the device before leaving the screen.
  await expect
    .poll(async () => ((await readProfileStore(page, "sync_queue")) as { type: string }[]).some((event) => event.type === "mission_status"))
    .toBe(true);

  await page.goto("/tree");
  await expect(list(page).locator('[data-part="roots"]')).toContainText("1 missão feita ou tentada");
  await expect(list(page).locator('[data-part="branches"]')).toContainText("Mente e números");
  await expect(page.getByTestId("tree-drawing").locator('[data-part="root"]')).toHaveCount(1);
  // RF-16 CA4: the list reads Água, Raízes, Galhos, Folhas, Jardim.
  await expect(list(page).locator("li")).toHaveText([/^Água/, /^Raízes/, /^Galhos/, /^Folhas/, /^Jardim/]);
  // RF-16 CA7 and I48: no number in the drawing, no XP on the page.
  await expect(page.getByTestId("tree-drawing")).not.toContainText(/\d/);
  await expect(page.getByRole("main")).not.toContainText("XP");

  // I5: nothing removes it.
  await page.reload();
  await expect(page.getByTestId("tree-drawing").locator('[data-part="root"]')).toHaveCount(1);
  expect(posts).toEqual([]);
});

/** Turns calm mode on for the active profile (the toggle arrives in E13). */
async function setCalmMode(page: import("@playwright/test").Page) {
  await page.evaluate(async () => {
    const done = <T,>(req: IDBRequest<T>) =>
      new Promise<T>((resolve, reject) => {
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    const meta = await done(indexedDB.open("evolum-meta"));
    const id = await done(meta.transaction("session_state").objectStore("session_state").get("active_profile_id"));
    meta.close();
    const db = await done(indexedDB.open(`evolum-profile-${String(id)}`));
    const prefs = (await done(db.transaction("prefs").objectStore("prefs").get("prefs"))) as Record<string, unknown> | undefined;
    const tx = db.transaction("prefs", "readwrite");
    tx.objectStore("prefs").put({ ...prefs, calm_mode: true }, "prefs");
    await new Promise((resolve) => (tx.oncomplete = resolve));
    db.close();
  });
}

test("A2 (RNF-18, I28): one breath of light, none in Modo calmo; no sideways scroll at 360 px", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/day/1");
  await declareAndSkipOnboarding(page);
  await page.goto("/tree");
  await expect(list(page).locator('[data-part="water"]')).toBeVisible();
  // The first view of a session grows nothing: only the breath runs, one loop for the screen.
  await expect.poll(() => page.evaluate(() => document.getAnimations().length)).toBe(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);

  await setCalmMode(page);
  await page.reload();
  await expect(page.locator('html[data-calm="true"]')).toHaveCount(1);
  await expect(list(page).locator('[data-part="water"]')).toBeVisible();
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  await expect(page.getByTestId("tree-drawing").locator('[data-part="water"]')).toBeVisible();
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("RNF-18 item 9: prefers-reduced-motion stops the breath too", async ({ page }) => {
    await page.goto("/tree");
    await expect(list(page).locator('[data-part="water"]')).toBeVisible();
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  });
});
