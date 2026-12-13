import { expect, test, type Page } from "@playwright/test";
import { SECOND_PATH, servePacks } from "./fixtures";
import { declareAndSkipOnboarding, playUntilEnd, readProfileStore, passDesert } from "./helpers";

/*
 * J3: multi-Trilha with one Trilha. The Trilha ativa is state of the profile, never part of a URL (RN-111); the device
 * keys are "{path}:{n}" (RN-112); a v1 device database migrates without losing anything (I4, I5).
 */

const PATH_CODES = ["renovar-a-mente", SECOND_PATH];

/** Every request URL of the page, to check that no Trilha code ever goes in one (RN-111). */
function recordUrls(page: Page): string[] {
  const urls: string[] = [];
  page.on("request", (request) => urls.push(request.url()));
  return urls;
}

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

test.describe("with fixture packs (no service worker)", () => {
  test.use({ serviceWorkers: "block" });

  test("I1: every published Day of the Trilha ativa answers and opens", async ({ page, context }) => {
    const published = [3, 7, 8, 11, 12];
    await servePacks(context, published);
    await page.goto("/day/3");
    await declareAndSkipOnboarding(page);
    for (const day of published) {
      const response = await page.goto(`/day/${day}`);
      expect(response?.status(), `/day/${day}`).toBe(200);
      await passDesert(page);
      await expect(page.getByRole("button", { name: day === 7 ? "Seguir" : "Começar a lição" })).toBeVisible();
      await expect(page.getByRole("heading", { name: "Em breve" })).toHaveCount(0);
    }
  });

  test("RF-02 CA4, RF-58, MJ-3: the Visitor starts in Renovar a Mente; the Trilha ativa decides the Day, never the URL", async ({ page, context }) => {
    const urls = recordUrls(page);
    await servePacks(context, [3], { secondPath: true });
    await page.goto("/day/3");
    await declareAndSkipOnboarding(page);
    expect(((await readProfileStore(page, "prefs")) as { active_path?: string }[])[0]?.active_path ?? "renovar-a-mente").toBe("renovar-a-mente");
    await expect(page.getByText("Dia de teste 3")).toBeVisible();
    // Day 1 of Renovar a Mente has no pack here; Day 1 of the second Trilha is not the active one.
    await page.goto("/day/1");
    await expect(page.getByRole("heading", { name: "Em breve" })).toBeVisible();
    // MJ-3: above the day_count of the Trilha ativa, 200 and the number of Paradas.
    const beyond = await page.goto("/day/25");
    expect(beyond?.status()).toBe(200);
    await expect(page.getByText("Este caminho tem 21 Paradas.")).toBeVisible();

    await setActivePath(page, SECOND_PATH);
    await page.goto("/day/1");
    await expect(page.getByText("Dia de teste da segunda Trilha")).toBeVisible();
    await page.goto("/day/7");
    await expect(page.getByText("Este caminho tem 5 Paradas.")).toBeVisible();
    await page.goto("/learn");
    // RF-42: one Região per Trilha on the Mapa; the second one has its five Paradas.
    const second = page.getByTestId("map-list").locator('[data-part="region"]', { hasText: "Região Segunda Trilha" });
    await expect(second.locator('[data-part="stop"]')).toHaveCount(5);

    // The Árvore is one per profile: a Day of the second Trilha grows it, and switching back keeps it (CA2, I5).
    await page.goto("/day/1");
    await passDesert(page);
    await page.getByRole("button", { name: "Começar a lição" }).click();
    await playUntilEnd(page);
    const progress = ((await readProfileStore(page, "progress_cache")) as { lessons: Record<string, unknown> }[])[0];
    expect(Object.keys(progress?.lessons ?? {})).toEqual([`${SECOND_PATH}:1`]);
    // RF-42, RF-58: tapping a Parada of another Região makes its Trilha the Trilha ativa; the URL has only the Day.
    await page.goto("/learn");
    await page.getByTestId("map-list").getByRole("link", { name: /^Dia de teste 3:/ }).click();
    await expect(page).toHaveURL(/\/day\/3$/);
    await expect.poll(async () => ((await readProfileStore(page, "prefs")) as { active_path?: string }[])[0]?.active_path).toBe("renovar-a-mente");
    await page.goto("/tree");
    await expect(page.getByRole("list", { name: "O que tem na sua árvore" }).locator('[data-part="branches"]')).toContainText("Emoções");

    for (const url of urls) for (const code of PATH_CODES) expect(url, "RN-111").not.toContain(code);
  });

  test("RN-112: a v1 device database migrates to v2 without losing anything (I4, I5)", async ({ page, context }) => {
    await servePacks(context, [3, 7, 8]);
    await page.goto("/offline");
    await page.evaluate(async () => {
      const open = (name: string, upgrade: (db: IDBDatabase) => void) =>
        new Promise<IDBDatabase>((resolve, reject) => {
          const req = indexedDB.open(name, 1);
          req.onupgradeneeded = () => upgrade(req.result);
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => reject(req.error);
        });
      const id = "0190a1b2-c3d4-7e5f-8a9b-0c1d2e3f4a5b";
      const meta = await open("evolum-meta", (db) => {
        db.createObjectStore("profiles", { keyPath: "profile_id" });
        db.createObjectStore("session_state");
        db.createObjectStore("packs", { keyPath: "hash" });
      });
      const metaTx = meta.transaction(["profiles", "session_state"], "readwrite");
      metaTx.objectStore("profiles").put({
        profile_id: id,
        nickname: "Perfil 1",
        pin_hash: null,
        pin_salt: null,
        adult_declared_at: "2026-11-30T10:00:00.000Z",
        linked_user_id: null,
        created_at: "2026-11-30T10:00:00.000Z",
      });
      metaTx.objectStore("session_state").put(id, "active_profile_id");
      await new Promise((resolve) => (metaTx.oncomplete = resolve));
      meta.close();

      // The exact v1 layout of E6: keys by day number.
      const profile = await open(`evolum-profile-${id}`, (db) => {
        db.createObjectStore("days_done", { keyPath: "day_number" });
        db.createObjectStore("prefs");
        db.createObjectStore("sync_queue", { keyPath: "client_event_id" });
        db.createObjectStore("progress_cache");
        db.createObjectStore("lesson_resume", { keyPath: "day_number" });
        db.createObjectStore("personal");
        db.createObjectStore("faith_seen", { keyPath: "id" });
      });
      const tx = profile.transaction(["days_done", "prefs", "sync_queue", "progress_cache", "lesson_resume"], "readwrite");
      tx.objectStore("prefs").put({ learn_mode: "read_only", font_size: "A", calm_mode: false, focus: null, daily_minutes: null, onboarding_start_seen: true, onboarding_after_lesson_seen: true }, "prefs");
      tx.objectStore("days_done").put({ day_number: 7, done_on: "2026-12-01" });
      tx.objectStore("lesson_resume").put({ day_number: 8, content_hash: "fixture-8", attempt_id: "a8", started_at: "2026-12-02T10:00:00.000Z", variant: "full", step: 2, answers: {}, review: null });
      tx.objectStore("sync_queue").put({ client_event_id: "e1", type: "mission_status", payload: { mission_code: "d3.fixture", status: "tentei", client_event_id: "e1", occurred_at: "2026-12-01T10:00:00.000Z" } });
      tx.objectStore("sync_queue").put({ client_event_id: "e2", type: "mission_status", payload: { mission_code: "d3.fixture", status: "nao_deu", client_event_id: "e2", occurred_at: "2026-12-01T11:00:00.000Z" } });
      tx.objectStore("progress_cache").put(
        {
          xp: { total: 25 },
          competencies: {},
          review_sources: {},
          labels: {},
          lessons: { "3": { variant: "full", done_on: "2026-11-30" } },
          missions: { "d3.fixture": { day_number: 3, status: "nao_deu" } },
        },
        "progress",
      );
      await new Promise((resolve) => (tx.oncomplete = resolve));
      profile.close();
    });

    await page.goto("/learn");
    const mapList = page.getByTestId("map-list");
    await expect(mapList.getByRole("link", { name: /^Dia de teste 3:/ })).toContainText("feita");
    await expect(mapList.getByRole("link", { name: /^Dia de pausa:/ })).toContainText("feita");
    await expect(mapList.getByRole("link", { name: /^Dia de teste 8:/ })).toContainText("em andamento");

    expect(await readProfileStore(page, "days_done")).toEqual([{ key: "renovar-a-mente:7", path: "renovar-a-mente", day_number: 7, done_on: "2026-12-01", done_at: null }]);
    expect(await readProfileStore(page, "lesson_resume")).toMatchObject([{ key: "renovar-a-mente:8", path: "renovar-a-mente", day_number: 8, step: 2 }]);
    const progress = ((await readProfileStore(page, "progress_cache")) as Record<string, unknown>[])[0];
    expect(progress).toMatchObject({
      xp: { total: 25 },
      lessons: { "renovar-a-mente:3": { variant: "full", done_on: "2026-11-30" } },
      missions: { "d3.fixture": { path: "renovar-a-mente", day_number: 3, status: "nao_deu", ever_done: "tentei" } },
    });

    // The root of the Tentei stays after the Não deu, and the Day 3 branch is still there.
    await page.goto("/tree");
    const list = page.getByRole("list", { name: "O que tem na sua árvore" });
    await expect(list.locator('[data-part="roots"]')).toContainText("1 missão feita ou tentada");
    await expect(list.locator('[data-part="branches"]')).toContainText("Emoções");
  });
});
