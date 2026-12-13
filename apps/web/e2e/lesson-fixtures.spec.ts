import { expect, test, type Page } from "@playwright/test";
import { servePacks } from "./fixtures";
import { declareAndSkipOnboarding, playUntilEnd, readProfileStore, passDesert } from "./helpers";

// Page routes must see every pack request: no service worker here (offline packs come from Cache Storage).
test.use({ serviceWorkers: "block" });

interface Progress {
  competencies: Record<string, { nextReviewOn: string | null; step: number | null }>;
}

const progressOf = async (page: Page) => ((await readProfileStore(page, "progress_cache")) as Progress[])[0];

/** Plays a fixture lesson answering every item right ("Certa"). */
async function playRight(page: Page) {
  const main = page.getByRole("main");
  await passDesert(main);
  await main.getByRole("button", { name: "Começar a lição" }).click();
  await main.getByRole("button", { name: "Continuar" }).click();
  const done = main.getByRole("heading", { name: "Você voltou para Casa" });
  const right = main.getByRole("button", { name: "Certa" });
  for (;;) {
    await expect(done.or(right)).toBeVisible();
    if (await done.isVisible()) break;
    await right.click();
    await main.getByRole("button", { name: "Responder" }).click();
    await main.getByRole("button", { name: "Seguir" }).click();
  }
}

test("RN-27: Day 7 is done with Seguir, and Hoje then suggests Day 8", async ({ page, context }) => {
  await servePacks(context, [7, 8]);
  await page.goto("/day/7");
  await declareAndSkipOnboarding(page);
  await page.goto("/today");
  await expect(page.getByRole("link", { name: /Ir para o Dia 7/ })).toBeVisible();
  await page.goto("/day/7");
  await expect(page.getByText("Hoje é dia de pausa.")).toBeVisible();
  await page.getByRole("button", { name: "Seguir" }).click();
  await expect(page.getByRole("heading", { name: "Missão do Dia" })).toBeVisible();
  expect(await readProfileStore(page, "days_done")).toMatchObject([{ key: "renovar-a-mente:7", day_number: 7, done_at: expect.stringMatching(/T/) }]);
  // No attempt (RN-27).
  expect(await readProfileStore(page, "sync_queue")).toEqual([]);
  await page.goto("/today");
  await expect(page.getByRole("link", { name: /Ir para o Dia 8/ })).toBeVisible();
});

test("RN-26: a Day with a warning skipped, the next one done: Hoje suggests the Day after", async ({ page, context }) => {
  await servePacks(context, [10, 11, 12]);
  await page.goto("/day/11");
  await declareAndSkipOnboarding(page);
  await page.goto("/today");
  await expect(page.getByRole("link", { name: /Ir para o Dia 10/ })).toBeVisible();
  await page.goto("/day/11");
  await page.getByRole("button", { name: "Versão de 3 minutos" }).click();
  await playUntilEnd(page);
  await page.goto("/today");
  await expect(page.getByRole("link", { name: /Ir para o Dia 12/ })).toBeVisible();
  await page.goto("/learn");
  await expect(page.getByTestId("map-list").getByRole("link", { name: /^Dia de teste 10:/ })).toContainText("pode fazer quando quiser");
});

test("RF-13: the reviewable competency of Day 3 comes back on Day 8, with the packs offline", async ({ page, context }) => {
  const packs = await servePacks(context, [3, 8]);
  await page.clock.setFixedTime(new Date("2027-03-01T12:00:00"));
  await page.goto("/day/3");
  await declareAndSkipOnboarding(page);
  await playRight(page);
  expect((await progressOf(page))?.competencies["fixture.revisavel"]?.nextReviewOn).toBe("2027-03-02");
  // The Day 8 pack is fetched once, then the network goes away.
  await page.goto("/day/8");
  await passDesert(page);
  await expect(page.getByRole("button", { name: "Começar a lição" })).toBeVisible();
  packs.setOnline(false);

  await page.clock.setFixedTime(new Date("2027-03-03T12:00:00"));
  await page.goto("/day/8");
  await passDesert(page);
  await page.getByRole("button", { name: "Começar a lição" }).click();
  await page.getByRole("button", { name: "Continuar" }).click();
  for (let i = 0; i < 3; i++) {
    await page.getByRole("button", { name: "Não sei" }).click();
    await page.getByRole("button", { name: "Seguir" }).click();
  }
  await expect(page.getByText("Revisão: para não esquecer")).toBeVisible();
  await page.getByRole("button", { name: "Certa" }).click();
  await page.getByRole("button", { name: "Responder" }).click();
  await page.getByRole("button", { name: "Seguir" }).click();
  // Fim natural (RF-54): the review shows up as practiced, never as XP (I48).
  await expect(page.getByText(/^Você praticou: .*Tema revisável/)).toBeVisible();
  // Correct again: 1 day, then 3 days.
  expect((await progressOf(page))?.competencies["fixture.revisavel"]?.nextReviewOn).toBe("2027-03-06");
});

test("RN-29 and RN-29a: Praticar offers only reviewable competencies; when not due, the date does not move", async ({ page, context }) => {
  await servePacks(context, [3]);
  await page.goto("/day/3");
  await declareAndSkipOnboarding(page);
  await playRight(page);
  const before = (await progressOf(page))?.competencies["fixture.revisavel"];

  await page.goto("/tree");
  const practice = page.locator("section", { has: page.getByRole("heading", { name: "Praticar", exact: true }) });
  await expect(practice.getByRole("button", { name: "Tema revisável" })).toBeVisible();
  await expect(practice.getByRole("button", { name: "Tema não revisável" })).toHaveCount(0);
  await practice.getByRole("button", { name: "Tema revisável" }).click();
  await page.getByRole("button", { name: "Errada" }).click();
  await page.getByRole("button", { name: "Responder" }).click();
  await page.getByRole("button", { name: "Seguir" }).click();
  await expect(page.getByRole("heading", { name: "Revisão feita" })).toBeVisible();

  const after = (await progressOf(page))?.competencies["fixture.revisavel"];
  expect(after?.nextReviewOn).toBe(before?.nextReviewOn);
  expect(after?.step).toBe(before?.step);
});
