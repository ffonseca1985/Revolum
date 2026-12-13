import { expect, test, type Page } from "@playwright/test";
import { declareAndSkipOnboarding, setCalmMode, waitForOfflineReady, passDesert } from "./helpers";

/*
 * J7 (RF-46, I42, I43): a Day with guide_lines shows the Guia's balloon and "Quem é este guia?"; the help screen shows
 * no Guia. Runs on the preview packs (EVOLUM_INCLUDE_DRAFT=1), where Day 1 of Raciocínio · Primeiros passos has
 * Pitágoras with an imagined and a biographical line.
 */

/** Writes `prefs.active_path` of the active profile directly (the Mapa does it by a tap, RF-58). */
async function setActivePath(page: Page, path: string) {
  await page.evaluate(async (code) => {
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
    tx.objectStore("prefs").put({ ...prefs, active_path: code }, "prefs");
    await new Promise((resolve) => (tx.oncomplete = resolve));
    db.close();
  }, path);
}

test("RF-46: the Guia's balloon, \"fala imaginada\" and \"Quem é este guia?\"; no Guia on the help screen (I43)", async ({ page }) => {
  await page.goto("/day/1");
  await declareAndSkipOnboarding(page);
  await setActivePath(page, "raciocinio-pedrinhas");
  await page.goto("/day/1");

  const guide = page.getByRole("region", { name: "Fala do Guia" });
  await expect(guide).toBeVisible();
  await expect(guide.locator('figure[data-guide="pitagoras"]')).toHaveCount(2);
  await expect(guide.locator('figure[data-speech="imagined"]').getByText("fala imaginada")).toBeVisible();
  await expect(guide.locator('figure[data-speech="biographical"]').getByText("fala imaginada")).toHaveCount(0);
  await expect(guide.getByText("Pitágoras", { exact: true }).first()).toBeVisible();

  // First appearance in the Trilha: "Quem é este guia?" is open by itself, and closes and opens by a tap.
  const toggle = guide.getByRole("button", { name: "Quem é este guia?" });
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(guide.getByText("Existiu de verdade · Grécia antiga, século VI a.C.")).toBeVisible();
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await expect(guide.getByText("Este desenho é nosso.", { exact: false })).toBeVisible();

  // Day 2 is not the first appearance: the button is there, closed; the source line shows its reference.
  await page.goto("/day/2");
  await expect(page.getByRole("button", { name: "Quem é este guia?" })).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByText("Euclides, Elementos, livro VII, definição 6")).toBeVisible();

  // I43: the help screen, opened over a Day with a Guia, shows none.
  await page.getByRole("button", { name: "Preciso de ajuda agora" }).click();
  const help = page.getByRole("dialog", { name: "Preciso de ajuda agora" });
  await expect(help).toBeVisible();
  await expect(help.locator("[data-guide]")).toHaveCount(0);
  await expect(help.getByText("fala imaginada")).toHaveCount(0);
  await expect(help.getByText("Quem é este guia?")).toHaveCount(0);
});

/*
 * J7b: the portrait (manifest.art, one SVG per pose, fetched without credentials), Pitágoras in the arithmetic Days of
 * Renovar a Mente (P1-8: only source or biographical lines), no Guia on Day 4 (the scam Day), and the lines of a
 * Guardião Day on its start screen (RF-44 CA6: before the frame, never as the Guardião). Screenshots go to
 * PLAYWRIGHT_GUIDE_SHOTS_DIR only when it is set (never into the repository).
 */

const SHOTS = process.env.PLAYWRIGHT_GUIDE_SHOTS_DIR;

async function shoot(page: Page, name: string, target: ReturnType<Page["locator"]>) {
  if (!SHOTS) return;
  const original = page.viewportSize();
  for (const [width, height] of [
    [360, 740],
    [390, 844],
  ] as const) {
    await page.setViewportSize({ width, height });
    // The narrator of Renovar a Mente breathes without end (lesson.css); the portrait breathes once.
    await page.evaluate(() =>
      Promise.all(document.getAnimations().flatMap((animation) => (animation.effect?.getTiming().iterations === Infinity ? [] : [animation.finished]))),
    );
    // Below the sticky header and the preview banner.
    await target.evaluate((element) => window.scrollTo(0, element.getBoundingClientRect().top + window.scrollY - 170));
    await page.screenshot({ path: `${SHOTS}/${name}-${width}x${height}.png` });
  }
  if (original) await page.setViewportSize(original);
}

/** The portrait of the balloon has loaded: an object URL of the device's cache, decorative next to the name. */
async function expectPortrait(guide: ReturnType<Page["locator"]>, code: string) {
  const img = guide.locator(`figure[data-guide="${code}"] .guide-mark--art img`).first();
  await expect(img).toHaveAttribute("src", /^blob:/);
  await expect(img).toHaveAttribute("alt", "");
  await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
}

test("J7b: Pitágoras with his portrait in an arithmetic Day of Renovar a Mente; Day 4 without a Guia", async ({ page }) => {
  const artRequests: { url: string; cookie: boolean }[] = [];
  // The service worker may keep the drawing first (RN-113); the context sees its requests and the page's.
  page.context().on("request", (request) => {
    if (request.url().endsWith(".svg") && request.url().includes("/packs/")) artRequests.push({ url: request.url(), cookie: "cookie" in request.headers() });
  });
  await page.goto("/day/1");
  await declareAndSkipOnboarding(page);
  await setActivePath(page, "renovar-a-mente");
  await page.goto("/day/1");

  const guide = page.getByRole("region", { name: "Fala do Guia" });
  await expect(guide.locator('figure[data-guide="pitagoras"]').first()).toBeVisible();
  await expect(guide.locator('figure[data-speech="imagined"]')).toHaveCount(0);
  await expect(guide.getByText("fala imaginada")).toHaveCount(0);
  await expectPortrait(guide, "pitagoras");

  // First appearance in the Trilha: "Quem é este guia?" is open, with the whole drawing and its alt text.
  await expect(guide.getByRole("button", { name: "Quem é este guia?" })).toHaveAttribute("aria-expanded", "true");
  await expect(guide.getByRole("img", { name: /Desenho de Pitágoras/ })).toBeVisible();
  expect(artRequests.length).toBeGreaterThan(0);
  expect(artRequests.every((request) => !request.cookie)).toBe(true);
  await shoot(page, "pitagoras-quem-e", guide.locator(".guide-intro"));
  await shoot(page, "pitagoras-balao", guide.locator("figure[data-guide]").first());

  // The downloaded portrait still loads after a fresh navigation with the network off.
  await waitForOfflineReady(page);
  await page.context().setOffline(true);
  await page.reload();
  await expectPortrait(guide, "pitagoras");
  await page.context().setOffline(false);

  // Day 4 (the scam Day): no Guia at all.
  await page.goto("/day/4");
  await passDesert(page);
  await expect(page.getByRole("button", { name: "Começar a lição" })).toBeVisible();
  await expect(page.locator("[data-guide]")).toHaveCount(0);
  await expect(page.getByText("Quem é este guia?")).toHaveCount(0);
});

test("J7b: a Guardião Day shows its Guia lines on the start screen, before the frame", async ({ page }) => {
  await page.goto("/day/1");
  await declareAndSkipOnboarding(page);
  await setActivePath(page, "renovar-a-mente");
  await page.goto("/day/8");

  const main = page.getByRole("main");
  const guide = main.getByRole("region", { name: "Fala do Guia" });
  await expect(guide.locator('figure[data-guide="pitagoras"]').first()).toBeVisible();
  await expect(guide.getByText("Euclides, Elementos, livro V, definição 3")).toBeVisible();
  await expectPortrait(guide, "pitagoras");
  await expect(main.getByRole("link", { name: "Pular o Guardião" })).toBeVisible();

  // Once the lesson starts, the Guia leaves: the Aquecimento, the frame and the Itens show none.
  await passDesert(main);
  await main.getByRole("button", { name: "Começar a lição" }).click();
  await expect(main.getByRole("button", { name: "Não sei" }).or(main.getByRole("button", { name: "Continuar" })).first()).toBeVisible();
  await expect(main.locator("[data-guide]")).toHaveCount(0);
});

test("J7b: Sócrates with his portrait in Perguntar", async ({ page }) => {
  await page.goto("/day/1");
  await declareAndSkipOnboarding(page);
  await setActivePath(page, "perguntar");
  await page.goto("/day/1");

  const guide = page.getByRole("region", { name: "Fala do Guia" });
  await expect(guide.locator('figure[data-guide="socrates"]').first()).toBeVisible();
  await expectPortrait(guide, "socrates");
  await expect(guide.getByRole("img", { name: /Desenho de Sócrates/ })).toBeVisible();
  await shoot(page, "socrates-quem-e", guide.locator(".guide-intro"));
  await shoot(page, "socrates-balao", guide.locator("figure[data-guide]").first());
});

for (const mode of ["calm", "reduced"] as const) {
  test(`J7b: the portrait is still with ${mode === "calm" ? "Modo calmo" : "prefers-reduced-motion"} (I28): no animation, no requestAnimationFrame`, async ({ page }) => {
    if (mode === "reduced") await page.emulateMedia({ reducedMotion: "reduce" });
    await page.addInitScript(() => {
      const original = window.requestAnimationFrame.bind(window);
      (window as unknown as { __rafCalls: number }).__rafCalls = 0;
      window.requestAnimationFrame = (callback) => {
        (window as unknown as { __rafCalls: number }).__rafCalls += 1;
        return original(callback);
      };
    });
    await page.goto("/day/1");
    await declareAndSkipOnboarding(page);
    await setActivePath(page, "renovar-a-mente");
    if (mode === "calm") await setCalmMode(page);
    await page.goto("/day/1");
    const guide = page.getByRole("region", { name: "Fala do Guia" });
    await expectPortrait(guide, "pitagoras");
    await page.waitForTimeout(400);
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
    expect(await page.evaluate(() => (window as unknown as { __rafCalls: number }).__rafCalls)).toBe(0);
  });
}
