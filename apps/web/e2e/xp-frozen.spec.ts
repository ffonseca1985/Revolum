import { expect, test, type Page } from "@playwright/test";
import { declareAndSkipOnboarding, playStep, passDesert } from "./helpers";

/*
 * I48 and RF-28 CA1: the text "XP" appears on no screen, with or without calm mode. Walks the entry, Hoje, the Mapa
 * (drawing and list), the whole Day 1, the Mission, the Tree, Eu and the profiles. Needs a preview build
 * (EVOLUM_INCLUDE_DRAFT=1): Day 1 is still draft.
 */

/** Visible text, the title and every accessible label of the page: none may say "XP". */
async function expectNoXp(page: Page, where: string) {
  const text = await page.evaluate(() =>
    [
      document.title,
      document.body.innerText,
      ...[...document.querySelectorAll("[aria-label], [title], [alt], [placeholder]")].flatMap((el) =>
        ["aria-label", "title", "alt", "placeholder"].map((name) => el.getAttribute(name) ?? ""),
      ),
    ].join("\n"),
  );
  expect(text, `"XP" on ${where}`).not.toMatch(/XP/);
}

/** Turns calm mode on for the active profile (the toggle arrives in E13). */
async function setCalmMode(page: Page) {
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

for (const calm of [false, true]) {
  test(`I48: no screen shows "XP" (calm mode ${calm ? "on" : "off"})`, async ({ page }) => {
    await page.goto("/");
    await expectNoXp(page, "entry");
    await page.getByRole("link", { name: "Experimentar uma situação" }).click();
    await expect(page.getByRole("heading", { name: "O Evolum é para pessoas com 18 anos ou mais." })).toBeVisible();
    await expectNoXp(page, "18+ declaration");
    await declareAndSkipOnboarding(page);
    if (calm) {
      await setCalmMode(page);
      await page.reload();
    }

    // The whole Day 1, screen by screen.
    await passDesert(page);
    await page.getByRole("button", { name: "Começar a lição" }).click();
    for (let step = 0; step < 40; step++) {
      await expectNoXp(page, `Day 1, step ${step + 1}`);
      if (!(await playStep(page))) break;
    }
    await expect(page.getByRole("heading", { name: "Você voltou para Casa" })).toBeVisible();
    await expectNoXp(page, "Fim natural");

    await page.getByRole("button", { name: "Ver a missão" }).click();
    await expect(page.getByRole("heading", { name: "Missão do Dia" })).toBeVisible();
    await expectNoXp(page, "Mission");
    await page.getByRole("button", { name: "Fiz" }).click();
    await expect(page.getByText("Que bom que você fez.")).toBeVisible();
    await expectNoXp(page, "Mission marked");
    await page.getByRole("button", { name: "Continuar" }).click();
    await expectNoXp(page, "optional block");

    for (const [path, heading] of [
      ["/today", "Olá!"],
      ["/learn", "Mapa"],
      ["/tree", "Minha Árvore"],
      ["/me", "Eu"],
    ] as const) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
      await expectNoXp(page, path);
    }
    await expect(page.getByRole("heading", { name: "Perfis deste celular" })).toBeVisible();
    await expectNoXp(page, "profiles");
  });
}
