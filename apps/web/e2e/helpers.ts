import { expect, type Locator, type Page } from "@playwright/test";

/** Waits until the service worker controls the page and the packs are kept on the device (RF-30). */
export async function waitForOfflineReady(page: Page) {
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller)), { timeout: 20_000 }).toBe(true);
  await expect
    .poll(async () => page.evaluate(async () => (await (await caches.open("evolum-packs-v1")).keys()).length), { timeout: 20_000 })
    .toBeGreaterThan(1);
}

/** Entry: 18+ declaration and onboarding screen 1 (skipped). */
export async function declareAndSkipOnboarding(page: Page) {
  await page.getByRole("button", { name: "Tenho 18 anos ou mais" }).click();
  await page.getByRole("button", { name: "Pular a história" }).click();
  await expect(page.getByRole("heading", { name: "Esta é a sua Casa" })).toBeVisible();
  await page.getByRole("button", { name: "Continuar" }).click();
  await expect(page.getByRole("heading", { name: "Como prefere aprender?" })).toBeVisible();
  await page.getByRole("button", { name: "Pular" }).click();
  await expect(page.getByRole("heading", { name: "Como prefere aprender?" })).toBeHidden();
}

/**
 * A lembrança do deserto (F-20a): before every Day with a Palavra do Mestre, a full-screen desert moment with
 * "Seguir para a lição". Fixture packs have none, so this waits briefly and moves on.
 */
export async function passDesert(scope: Page | Locator) {
  const go = scope.getByRole("button", { name: /^Seguir para a (lição|pausa)$/ });
  if (await go.isVisible({ timeout: 3_000 }).catch(() => false)) await go.click();
}

/** Plays one step of the lesson core with "Não sei" on every knowledge item. Returns false at the end. */
export async function playStep(page: Page): Promise<boolean> {
  const main = page.getByRole("main");
  const done = main.getByRole("heading", { name: "Você voltou para Casa" });
  const dontKnow = main.getByRole("button", { name: "Não sei" });
  const next = main.getByRole("button", { name: "Continuar" });
  const discernment = main.getByRole("group", { name: "Escolha uma opção" });
  // F-20: the Palavra do Mestre closes the lesson before "Você voltou para Casa".
  const word = main.getByRole("button", { name: "Entendi. Vou obedecer" });
  await expect(done.or(dontKnow).or(next).or(discernment).or(word).first()).toBeVisible();
  if (await done.isVisible()) return false;
  if (await word.isVisible()) {
    await word.click();
    return true;
  }
  if (await dontKnow.isVisible()) {
    await dontKnow.click();
    await main.getByRole("button", { name: "Seguir" }).click();
  } else if (await discernment.isVisible()) {
    await discernment.getByRole("button").first().click();
    await main.getByRole("button", { name: "Seguir" }).click();
  } else {
    await next.click();
  }
  return true;
}

export async function playUntilEnd(page: Page) {
  for (let i = 0; i < 40 && (await playStep(page)); i++);
  await expect(page.getByRole("heading", { name: "Você voltou para Casa" })).toBeVisible();
}

/** Reads a whole object store of a profile database (test only). */
export function readProfileStore(page: Page, storeName: string): Promise<unknown[]> {
  return page.evaluate(async (name) => {
    const open = (db: string) =>
      new Promise<IDBDatabase>((resolve, reject) => {
        const req = indexedDB.open(db);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    const all = <T,>(req: IDBRequest<T>) =>
      new Promise<T>((resolve, reject) => {
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    const meta = await open("evolum-meta");
    const id = await all(meta.transaction("session_state").objectStore("session_state").get("active_profile_id"));
    const db = await open(`evolum-profile-${String(id)}`);
    return all(db.transaction(name).objectStore(name).getAll());
  }, storeName);
}

/** Turns calm mode on for the active profile (the toggle arrives in E13). */
export async function setCalmMode(page: Page) {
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
