import { expect, test, type Page } from "@playwright/test";
import { declareAndSkipOnboarding, readProfileStore, waitForOfflineReady, passDesert } from "./helpers";

/*
 * J6, "pronto quando": an adult goes from the Mapa to the Guardião of Trecho 1 (Day 8), faces it with "Não sei" only,
 * keeps the Tesouro, sees its page in the Caderno, and nothing leaves the device beyond what any lesson already
 * records. RF-44, RF-45, RF-54, RF-55, RN-119, RN-144, RN-145, RNF-18. Needs a preview build (EVOLUM_INCLUDE_DRAFT=1).
 * The order is read from the Day 8 pack, never hard-coded: its slots may change. Screenshots go to PLAYWRIGHT_BOSS_SHOTS_DIR only
 * when it is set (never into the repository).
 */

const PATH_CODE = "renovar-a-mente";
const DAY = 8;
const SHOTS = process.env.PLAYWRIGHT_BOSS_SHOTS_DIR;

interface DayPlan {
  readonly title: string;
  readonly warm: number;
  readonly opening: number;
  readonly microlesson: number;
  readonly frameItems: number;
  readonly treasure: string;
}

/** What the Day 8 pack says the player must show, in order (RN-145). */
async function readPlan(page: Page): Promise<DayPlan> {
  return page.evaluate(
    async ({ path, day }) => {
      const json = async (url: string) => (await fetch(url, { credentials: "omit" })).json();
      const manifest = await json("/packs/manifest.json");
      const pack = await json(`/packs/${manifest.paths[path].days[String(day)]}.json`);
      const frame = pack.boss_frame;
      const treasure = await json(`/packs/${manifest.treasures[frame.treasure]}.json`);
      const screens = (pack.lesson.screens as { kind?: string; input?: unknown }[]).filter((s) => s.kind !== "forgiveness" && !s.input);
      if (screens.some((s) => s.kind === "items")) throw new Error("this test expects the Prática after the Microlição");
      const items = pack.lesson.items as { slot: number }[];
      return {
        title: frame.title as string,
        warm: items.filter((i) => i.slot < frame.starts_at_slot).length,
        opening: (frame.screens as unknown[]).length,
        microlesson: screens.length,
        frameItems: items.filter((i) => i.slot >= frame.starts_at_slot).length,
        treasure: treasure.name as string,
      };
    },
    { path: PATH_CODE, day: DAY },
  );
}

type Kind = "item" | "frame" | "screen" | "end";

async function stepKind(page: Page): Promise<Kind> {
  const main = page.getByRole("main");
  const end = main.getByRole("heading", { name: /Você voltou para Casa|Você jogou de novo/ });
  const dontKnow = main.getByRole("button", { name: "Não sei" });
  const opening = main.getByTestId("boss-opening");
  const next = main.getByRole("button", { name: "Continuar" });
  await expect(end.or(dontKnow).or(opening).or(next).first()).toBeVisible();
  if (await end.isVisible()) return "end";
  if (await opening.isVisible()) return "frame";
  if (await dontKnow.isVisible()) return "item";
  return "screen";
}

/** Answers an Item with "Não sei"; inside the frame, checks the hint (RN-144: absent before, then steps 1, 2, 3). */
async function dontKnow(page: Page, inFrame: boolean) {
  const main = page.getByRole("main");
  const hint = main.getByRole("button", { name: "Me dá uma pista" });
  await expect(hint).toHaveCount(0);
  await main.getByRole("button", { name: "Não sei" }).click();
  if (inFrame) {
    for (const shown of [1, 2, 3]) {
      await hint.click();
      await expect(main.getByTestId("hints").getByRole("listitem")).toHaveCount(shown);
    }
    await expect(hint).toHaveCount(0);
  } else {
    await expect(hint).toHaveCount(0);
  }
  await main.getByRole("button", { name: "Seguir" }).click();
}

/** Plays to the end with "Não sei" only, without checks. */
async function playToEnd(page: Page) {
  for (let i = 0; i < 40; i++) {
    const kind = await stepKind(page);
    if (kind === "end") return;
    if (kind === "item") {
      await page.getByRole("main").getByRole("button", { name: "Não sei" }).click();
      await page.getByRole("main").getByRole("button", { name: "Seguir" }).click();
    } else await page.getByRole("main").getByRole("button", { name: "Continuar" }).click();
  }
}

async function shoot(page: Page, name: string) {
  if (!SHOTS) return;
  const original = page.viewportSize();
  for (const [width, height] of [
    [360, 740],
    [390, 844],
  ] as const) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => Promise.all(document.getAnimations().map((animation) => animation.finished)));
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: `${SHOTS}/${name}-${width}x${height}.png`, fullPage: true });
  }
  if (original) await page.setViewportSize(original);
}

/** Every store of the profile database and of evolum-meta, keys and values (RN-119: "IndexedDB idêntico"). */
function dumpDatabases(page: Page): Promise<unknown> {
  return page.evaluate(async () => {
    const done = <T>(req: IDBRequest<T>) =>
      new Promise<T>((resolve, reject) => {
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    const dump = async (name: string) => {
      const db = await done(indexedDB.open(name));
      const out: Record<string, unknown> = {};
      for (const store of Array.from(db.objectStoreNames)) {
        const tx = db.transaction(store);
        out[store] = { keys: await done(tx.objectStore(store).getAllKeys()), values: await done(tx.objectStore(store).getAll()) };
      }
      db.close();
      return out;
    };
    const meta = await done(indexedDB.open("evolum-meta"));
    const id = await done(meta.transaction("session_state").objectStore("session_state").get("active_profile_id"));
    meta.close();
    return { meta: await dump("evolum-meta"), profile: await dump(`evolum-profile-${String(id)}`) };
  });
}

async function setPrefs(page: Page, change: Record<string, unknown>) {
  await page.evaluate(async (patch) => {
    const done = <T>(req: IDBRequest<T>) =>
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
    tx.objectStore("prefs").put({ ...prefs, ...patch }, "prefs");
    await new Promise((resolve) => (tx.oncomplete = resolve));
    db.close();
  }, change);
}

test("J6 pronto quando: from the Mapa, the Guardião with 'Não sei' only keeps the Tesouro; replay writes nothing; nothing leaves the device", async ({
  page,
}) => {
  test.setTimeout(120_000);
  const sent: string[] = [];
  const urls: string[] = [];
  page.on("request", (request) => {
    urls.push(request.url());
    if (request.method() !== "GET") sent.push(`${request.method()} ${request.url()}`);
  });

  await page.goto("/");
  await waitForOfflineReady(page);
  const plan = await readPlan(page);

  // From the Mapa to the Parada of Day 8 (every published Day is open, I1).
  await page.goto("/learn");
  await page.getByTestId("map-list").locator(`a[href="/day/${DAY}"]`).click();
  await expect(page).toHaveURL(new RegExp(`/day/${DAY}$`));
  await declareAndSkipOnboarding(page);
  const main = page.getByRole("main");
  await expect(main.getByRole("link", { name: "Pular o Guardião" })).toBeVisible();
  await passDesert(main);
  await main.getByRole("button", { name: "Começar a lição" }).click();

  // RN-145 order: Aquecimento → title and opening screens with the Tesouro announced → Microlição → frame Items.
  const expected: Kind[] = [
    ...Array<Kind>(plan.warm).fill("item"),
    ...Array<Kind>(plan.opening).fill("frame"),
    ...Array<Kind>(plan.microlesson).fill("screen"),
    ...Array<Kind>(plan.frameItems).fill("item"),
  ];
  const seen: Kind[] = [];
  for (let i = 0; i < 40; i++) {
    const kind = await stepKind(page);
    if (kind === "end") break;
    const inFrame = seen.length >= plan.warm;
    seen.push(kind);
    // "Pular o Guardião" is always there (RF-44); no timer, lives, score or counter inside the frame (I39).
    await expect(main.getByRole("link", { name: "Pular o Guardião" })).toBeVisible();
    if (inFrame) await expect(main).not.toContainText(/Passo \d|vidas|cronômetro|pontos|derrota/i);
    else await expect(main.getByText(plan.title)).toHaveCount(0);
    if (kind === "frame") {
      await expect(main.getByRole("heading", { name: plan.title })).toBeVisible();
      const last = seen.filter((k) => k === "frame").length === plan.opening;
      if (last) await expect(main.getByText(`Ao concluir, você guarda: ${plan.treasure}`)).toBeVisible();
      if (seen.filter((k) => k === "frame").length === 1) await shoot(page, "boss-opening");
      await main.getByRole("button", { name: "Continuar" }).click();
    } else if (kind === "item") {
      if (inFrame) await expect(main.getByText(`Ao concluir, você guarda: ${plan.treasure}`)).toBeVisible();
      await dontKnow(page, inFrame);
    } else await main.getByRole("button", { name: "Continuar" }).click();
  }
  expect(seen).toEqual(expected);

  // Fim natural with the Tesouro (RF-54 CA3, RF-45): kept with "Não sei" only (RF-44 CA5).
  await expect(main.getByRole("heading", { name: "Você voltou para Casa" })).toBeVisible();
  const page_ = main.getByTestId("treasure-page");
  await expect(page_).toContainText(`Tesouro guardado: ${plan.treasure}`);
  await expect(page_).toContainText("Para levar lá para fora:");
  await expect(page_).toContainText("Caderno de descobertas");
  await expect(main.getByRole("link", { name: "Voltar para casa" })).toBeVisible();
  await shoot(page, "boss-treasure");

  // What the device records is the same as for any lesson: one attempt, only "Não sei" (I11).
  const queue = (await readProfileStore(page, "sync_queue")) as { type: string; payload: Record<string, unknown> & { answers: { dont_know: boolean }[] } }[];
  expect(queue).toHaveLength(1);
  expect(queue[0]?.type).toBe("attempt");
  expect(Object.keys(queue[0]?.payload ?? {}).sort()).toEqual(
    ["answers", "attempt_id", "content_hash", "day_number", "finished_at", "kind", "path", "started_at", "variant"].sort(),
  );
  expect(queue[0]?.payload.answers.every((answer) => answer.dont_know)).toBe(true);

  // The Caderno in "Eu" shows the page (RF-45), derived from the Mapa projection.
  await page.goto("/me");
  await expect(page.getByTestId("notebook")).toContainText(`Tesouro: ${plan.treasure}`);

  // Replay (RF-55, RN-119): the IndexedDB is identical before and after.
  await page.goto(`/day/${DAY}`);
  await main.getByRole("button", { name: "Fazer de novo" }).click();
  const before = await dumpDatabases(page);
  await passDesert(main);
  await main.getByRole("button", { name: "Começar a lição" }).click();
  await playToEnd(page);
  await expect(main.getByRole("heading", { name: "Você jogou de novo" })).toBeVisible();
  await expect(main.getByTestId("treasure-page")).toContainText(plan.treasure);
  expect(await dumpDatabases(page)).toEqual(before);

  // Nothing left the device (I11): no request but GETs of the app and its packs, and none names the Trilha (RN-111).
  expect(sent).toEqual([]);
  const origin = new URL(page.url()).origin;
  for (const url of urls) {
    // A blob: URL of the page's origin is the Guia's portrait read from the device's cache (J7b): it never leaves it.
    expect(url.startsWith(origin) || url.startsWith(`blob:${origin}/`), url).toBe(true);
    expect(url, "RN-111").not.toContain(PATH_CODE);
  }
});

test("RF-44 CA3 and CA4: 'Pular o Guardião' goes back to the Mapa and loses nothing; coming back, the Guardião waits", async ({ page }) => {
  await page.goto(`/day/${DAY}`);
  await declareAndSkipOnboarding(page);
  const main = page.getByRole("main");
  await passDesert(main);
  await main.getByRole("button", { name: "Começar a lição" }).click();
  while ((await stepKind(page)) !== "frame") {
    await main.getByRole("button", { name: "Não sei" }).click();
    await main.getByRole("button", { name: "Seguir" }).click();
  }
  const resumeBefore = (await readProfileStore(page, "lesson_resume")) as { answers: Record<string, unknown> }[];
  await main.getByRole("link", { name: "Pular o Guardião" }).click();
  await expect(page).toHaveURL(/\/learn$/);
  // CA8: the Aquecimento answers stay recorded like any lesson's; nothing was queued, nothing done.
  expect(await readProfileStore(page, "lesson_resume")).toEqual(resumeBefore);
  expect(Object.keys(resumeBefore[0]?.answers ?? {})).not.toHaveLength(0);
  expect(await readProfileStore(page, "sync_queue")).toEqual([]);

  await page.goto(`/day/${DAY}`);
  await expect(main).toContainText("O Guardião espera sem pressa. Seu caminho até aqui está guardado.");
  await main.getByRole("button", { name: "Continuar" }).click();
  await expect(main.getByTestId("boss-opening")).toBeVisible();
});

for (const mode of ["calm", "reduced"] as const) {
  test(`RNF-18, I28: no animation and no requestAnimationFrame in the Guardião (${mode === "calm" ? "Modo calmo" : "prefers-reduced-motion"})`, async ({
    page,
  }) => {
    if (mode === "reduced") await page.emulateMedia({ reducedMotion: "reduce" });
    await page.addInitScript(() => {
      const original = window.requestAnimationFrame.bind(window);
      (window as unknown as { __rafCalls: number }).__rafCalls = 0;
      window.requestAnimationFrame = (callback) => {
        (window as unknown as { __rafCalls: number }).__rafCalls += 1;
        return original(callback);
      };
    });
    await page.goto(`/day/${DAY}`);
    await declareAndSkipOnboarding(page);
    if (mode === "calm") {
      await setPrefs(page, { calm_mode: true });
      await page.reload();
      await expect(page.locator("html")).toHaveAttribute("data-calm", "true");
    }
    const main = page.getByRole("main");
    const still = async () => {
      await page.waitForTimeout(400);
      expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
      expect(await page.evaluate(() => (window as unknown as { __rafCalls: number }).__rafCalls)).toBe(0);
    };
    await passDesert(main);
    await main.getByRole("button", { name: "Começar a lição" }).click();
    while ((await stepKind(page)) !== "frame") {
      await main.getByRole("button", { name: "Não sei" }).click();
      await main.getByRole("button", { name: "Seguir" }).click();
    }
    await still();
    await playToEnd(page);
    await expect(main.getByTestId("treasure-page")).toBeVisible();
    await still();
  });
}

test("RF-56: with frame_off the Guardião is a common Parada (no title, no announcement, no skip, no hint)", async ({ page }) => {
  await page.goto(`/day/${DAY}`);
  await declareAndSkipOnboarding(page);
  await setPrefs(page, { frame_off: true });
  await page.reload();
  const plan = await readPlan(page);
  const main = page.getByRole("main");
  await passDesert(main);
  await main.getByRole("button", { name: "Começar a lição" }).click();
  for (let i = 0; i < 40; i++) {
    const kind = await stepKind(page);
    expect(kind).not.toBe("frame");
    if (kind === "end") break;
    await expect(main.getByText(plan.title)).toHaveCount(0);
    await expect(main.getByRole("link", { name: "Pular o Guardião" })).toHaveCount(0);
    if (kind === "item") await dontKnow(page, false);
    else await main.getByRole("button", { name: "Continuar" }).click();
  }
  await expect(main.getByRole("heading", { name: "Você voltou para Casa" })).toBeVisible();
});
