import { expect, test, type Page } from "@playwright/test";
import { declareAndSkipOnboarding, playUntilEnd, waitForOfflineReady } from "./helpers";

/*
 * J6: the Mapa at /learn (RF-42, RF-43), its movement (RNF-18, IJ-11) and Modo calmo (I28). Needs a preview build
 * (EVOLUM_INCLUDE_DRAFT=1): Day 1 is still draft.
 */

const PATH_CODE = "renovar-a-mente";
const mapList = (page: Page) => page.getByTestId("map-list");

/** Counts every call to requestAnimationFrame from the first script of the page (RNF-18 item 9). */
async function countAnimationFrames(page: Page) {
  await page.addInitScript(() => {
    const original = window.requestAnimationFrame.bind(window);
    (window as unknown as { __rafCalls: number }).__rafCalls = 0;
    window.requestAnimationFrame = (callback) => {
      (window as unknown as { __rafCalls: number }).__rafCalls += 1;
      return original(callback);
    };
  });
}

/** Turns calm mode on for the active profile (the toggle arrives in E13). */
async function setCalmMode(page: Page) {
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

test("J6: offline, Day 1 done shows its Parada as feita on the Mapa; no request carries the Trilha (I11, RN-111)", async ({ page, context }) => {
  const urls: string[] = [];
  const posts: string[] = [];
  page.on("request", (request) => {
    urls.push(request.url());
    if (request.method() !== "GET") posts.push(`${request.method()} ${request.url()}`);
  });

  await page.goto("/");
  await waitForOfflineReady(page);
  await context.setOffline(true);

  await page.goto("/learn");
  await expect(page.getByRole("heading", { level: 1, name: "Mapa" })).toBeVisible();
  const firstStop = mapList(page).locator('[data-part="stop"]').first();
  await expect(firstStop).toHaveAttribute("data-state", "new");
  // RF-42 CA2: one suggested Parada, the first one.
  await expect(page.getByTestId("map-drawing").locator('[data-suggested="true"]')).toHaveCount(1);

  // Tap the Parada: it opens the Day of the Trilha ativa, with only the Day in the URL.
  await firstStop.getByRole("link").click();
  await expect(page).toHaveURL(/\/day\/1$/);
  await declareAndSkipOnboarding(page);
  await page.getByRole("button", { name: "Começar a lição" }).click();
  await playUntilEnd(page);
  // RF-54: the back button names the Mapa.
  await page.getByRole("link", { name: "Voltar ao Mapa" }).click();
  await expect(page).toHaveURL(/\/learn$/);

  await expect(mapList(page).locator('[data-part="stop"]').first()).toHaveAttribute("data-state", "done");
  await expect(mapList(page).locator('[data-part="stop"]').first()).toContainText("feita");
  await expect(page.getByTestId("map-drawing").locator('[data-part="stop"]').first()).toHaveAttribute("data-state", "done");
  // CA3, I5, I41: no digit in the drawing; CA1: nothing locked.
  await expect(page.getByTestId("map-drawing")).not.toContainText(/\d/);
  await expect(page.getByRole("main")).not.toContainText(/bloquead|cadeado/i);
  // CA6: the list reads Árvore, Jardim, then the Região.
  await expect(mapList(page).locator(":scope > li")).toHaveText([/^Árvore/, /^Jardim/, /^Região Renovar a Mente/]);
  // CA7: from the Região, one tap back to the center.
  await page.getByRole("button", { name: "Voltar ao centro" }).click();
  await expect(page.getByTestId("map-center")).toBeInViewport();

  // I38: nothing regresses after a reload.
  await page.reload();
  await expect(mapList(page).locator('[data-part="stop"]').first()).toHaveAttribute("data-state", "done");

  for (const url of urls) expect(url, "RN-111").not.toContain(PATH_CODE);
  expect(posts).toEqual([]);
});

test("IJ-11: the help button answers in the middle of a screen transition", async ({ page }) => {
  await page.goto("/today");
  // Slow every animation down so the click lands in the middle of the Mapa's entry.
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Animation.enable");
  await cdp.send("Animation.setPlaybackRate", { playbackRate: 0.01 });
  await page.getByRole("navigation", { name: "Principal" }).getByRole("link", { name: "Mapa" }).click();
  const running = () =>
    page.evaluate(() => document.getAnimations().some((animation) => (animation as CSSAnimation).animationName === "map-enter" && animation.playState === "running"));
  await expect.poll(running).toBe(true);

  await page.getByRole("button", { name: "Preciso de ajuda agora" }).click();
  await expect(page.getByRole("dialog", { name: "Preciso de ajuda agora" })).toBeVisible();
  expect(await running()).toBe(true);
});

for (const mode of ["calm", "reduced"] as const) {
  test(`RNF-18, I28: no animation and no requestAnimationFrame on the Mapa (${mode === "calm" ? "Modo calmo" : "prefers-reduced-motion"})`, async ({ page }) => {
    if (mode === "reduced") await page.emulateMedia({ reducedMotion: "reduce" });
    await countAnimationFrames(page);
    await page.goto("/day/1");
    await declareAndSkipOnboarding(page);
    if (mode === "calm") await setCalmMode(page);

    await page.goto("/learn");
    await expect(mapList(page).locator('[data-part="stop"]').first()).toBeVisible();
    if (mode === "calm") await expect(page.locator("html")).toHaveAttribute("data-calm", "true");
    else await expect(page.locator("html")).not.toHaveAttribute("data-calm", /.*/);
    // Let anything that would start, start.
    await page.waitForTimeout(500);
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
    expect(await page.evaluate(() => (window as unknown as { __rafCalls: number }).__rafCalls)).toBe(0);
  });
}
