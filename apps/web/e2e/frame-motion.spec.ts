import { expect, test, type Page } from "@playwright/test";
import { declareAndSkipOnboarding } from "./helpers";

/*
 * Moldura A2 (RNF-18, I10, I28): the screen transition never holds back "Preciso de ajuda agora"; calm mode and reduced
 * motion stop every animation; phones and a tablet never scroll sideways and keep 48 px targets.
 */

const SCREENS = ["/", "/today", "/me"];
const helpButton = (page: Page) => page.getByRole("button", { name: "Preciso de ajuda agora" });
const helpDialog = (page: Page) => page.getByRole("dialog", { name: "Preciso de ajuda agora" });

/** Declares 18+ and turns calm mode on in the active profile's preferences (the toggle arrives in E13). */
async function setCalm(page: Page) {
  await page.goto("/day/1");
  await declareAndSkipOnboarding(page);
  await page.evaluate(async () => {
    const open = (name: string) =>
      new Promise<IDBDatabase>((resolve, reject) => {
        const req = indexedDB.open(name);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    const done = <T,>(req: IDBRequest<T>) =>
      new Promise<T>((resolve, reject) => {
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    const meta = await open("evolum-meta");
    const id = await done(meta.transaction("session_state").objectStore("session_state").get("active_profile_id"));
    const db = await open(`evolum-profile-${String(id)}`);
    const prefs = (await done(db.transaction("prefs").objectStore("prefs").get("prefs"))) as Record<string, unknown> | undefined;
    await done(db.transaction("prefs", "readwrite").objectStore("prefs").put({ ...prefs, calm_mode: true }, "prefs"));
  });
}

test("the help opens in the middle of a screen transition, and the help button never animates (IJ-11)", async ({ page }) => {
  await page.goto("/today");
  await expect(page.getByRole("heading", { name: "Olá!" })).toBeVisible();
  // Starts the move to "Eu" and freezes the entering screen halfway, so the click lands during the transition.
  const frozen = await page.evaluate(async () => {
    document.querySelector<HTMLAnchorElement>('nav a[href="/me"]')?.click();
    for (let i = 0; i < 300; i++) {
      const enter = document.getAnimations().find((a) => (a as CSSAnimation).animationName === "ev-enter");
      if (enter && document.querySelector("h1")?.textContent === "Eu") {
        enter.pause();
        enter.currentTime = 120;
        return true;
      }
      await new Promise((resolve) => requestAnimationFrame(resolve));
    }
    return false;
  });
  expect(frozen).toBe(true);
  expect(await helpButton(page).evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);
  await helpButton(page).click({ timeout: 1000 });
  await expect(helpDialog(page)).toBeVisible();
  // The help screen itself has no animation (RNF-18 item 7); it covers the whole screen.
  expect(await helpDialog(page).evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);
});

test.describe("calm mode stops every animation (I28)", () => {
  for (const path of SCREENS) {
    test(`calm: ${path}`, async ({ page }) => {
      await setCalm(page);
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("data-calm", "true");
      await expect.poll(() => page.evaluate(() => document.getAnimations().length)).toBe(0);
    });
  }
});

test.describe("reduced motion stops every animation (RNF-18 item 9)", () => {
  test.use({ reducedMotion: "reduce" });
  for (const path of SCREENS) {
    test(`reduced motion: ${path}`, async ({ page }) => {
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
    });
  }
});

for (const [width, height] of [
  [360, 740],
  [390, 844],
  [768, 1024],
] as const) {
  test.describe(`${width}×${height}`, () => {
    test.use({ viewport: { width, height } });
    for (const fontSize of ["A", "A++"]) {
      test(`no sideways scroll and 48 px targets, text ${fontSize}`, async ({ page }) => {
        for (const path of SCREENS) {
          await page.goto(path);
          await page.evaluate((size) => (document.documentElement.dataset.fontSize = size), fontSize);
          await expect(helpButton(page)).toBeVisible();
          const result = await page.evaluate(() => ({
            sideways: document.documentElement.scrollWidth > window.innerWidth,
            small: [...document.querySelectorAll<HTMLElement>("header button, nav a, main a, main button")]
              .filter((el) => el.offsetParent !== null)
              .map((el) => ({ text: el.textContent?.trim(), box: el.getBoundingClientRect() }))
              .filter(({ box }) => box.width < 47.5 || box.height < 47.5)
              .map(({ text }) => text),
          }));
          expect(result, path).toEqual({ sideways: false, small: [] });
        }
      });
    }
  });
}
