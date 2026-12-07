import { expect, test, type Page } from "@playwright/test";
import { declareAndSkipOnboarding } from "./helpers";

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
