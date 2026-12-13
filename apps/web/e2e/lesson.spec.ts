import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { declareAndSkipOnboarding, playStep, playUntilEnd, readProfileStore, setCalmMode, waitForOfflineReady, passDesert } from "./helpers";

/*
 * E6: Day 1 on the device, as a Visitor. Needs a preview build (EVOLUM_INCLUDE_DRAFT=1): Day 1 is still draft.
 */

async function expectNoViolations(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
}

interface QueuedAttempt {
  type: string;
  payload: { kind: string; variant: string; day_number: number; answers: { slot: number; dont_know: boolean; response_raw: string | null }[] };
}

test("RF-02 CA1 and CA2: offline, without account, a Visitor finishes Day 1 and no POST leaves", async ({ page, context }) => {
  const posts: string[] = [];
  page.on("request", (request) => {
    if (request.method() !== "GET") posts.push(`${request.method()} ${request.url()}`);
  });

  await page.goto("/");
  await waitForOfflineReady(page);
  await context.setOffline(true);

  await page.getByRole("link", { name: "Experimentar uma situação" }).click();
  await expect(page.getByRole("heading", { name: "O Evolum é para pessoas com 18 anos ou mais." })).toBeVisible();
  await declareAndSkipOnboarding(page);
  await expect(page.getByText("PREVIEW, conteúdo em revisão")).toBeVisible();
  await passDesert(page);
  await page.getByRole("button", { name: "Começar a lição" }).click();
  await playUntilEnd(page);
  // Fim natural (RF-54): what was practiced, the Mission as an invitation off the screen, no number (I48).
  await expect(page.getByText(/^Você praticou: /)).toBeVisible();
  await expect(page.getByRole("heading", { name: "Agora, fora da tela" })).toBeVisible();
  await expect(page.getByText("Por hoje está bom? Até a próxima.")).toBeVisible();
  await expect(page.getByRole("main")).not.toContainText("XP");

  // Mission (RF-15): no loss.
  await page.getByRole("button", { name: "Ver a missão" }).click();
  await expect(page.getByRole("heading", { name: "Missão do Dia" })).toBeVisible();
  await page.getByRole("button", { name: "Não deu desta vez" }).click();
  await expect(page.getByText("Tudo bem. A missão continua aqui quando quiser.")).toBeVisible();
  await page.getByRole("button", { name: "Continuar" }).click();
  // Optional block: "Pular" on top, nothing recorded (RF-19).
  await expect(page.getByText("Opcional · Gente que voltou")).toBeVisible();
  await page.getByRole("button", { name: "Pular" }).click();
  // Onboarding screens 2 and 3, open question, offer (RF-03).
  await expect(page.getByRole("heading", { name: "O que você quer melhorar primeiro?" })).toBeVisible();
  await page.getByRole("button", { name: "Pular" }).click();
  await page.getByRole("button", { name: "Pular" }).click();
  await page.getByRole("button", { name: "Pular" }).click();
  await expect(page.getByRole("heading", { name: "Quer guardar sua árvore? Crie sua conta." })).toBeVisible();
  await page.getByRole("button", { name: "Agora não" }).click();
  await expect(page.getByRole("heading", { name: "Dia concluído" })).toBeVisible();

  const queue = (await readProfileStore(page, "sync_queue")) as QueuedAttempt[];
  const attempt = queue.find((e) => e.type === "attempt");
  expect(attempt?.payload).toMatchObject({ kind: "lesson", variant: "full", day_number: 1 });
  // RF-12 CA1: the discernment item (slot 6) never enters the queue.
  expect(attempt?.payload.answers.map((a) => a.slot)).toEqual([1, 2, 3, 4, 5]);
  expect(queue.some((e) => e.type === "mission_status")).toBe(true);
  expect(await readProfileStore(page, "faith_seen")).toEqual([]);

  await context.setOffline(false);
  expect(posts).toEqual([]);
});

test("RF-04 CA3: under 18 reaches no lesson; the help stays at hand", async ({ page }) => {
  await page.goto("/day/1");
  await page.getByRole("button", { name: "Tenho menos de 18" }).click();
  await expect(page.getByRole("heading", { name: "O Evolum ainda não atende menores de 18 anos." })).toBeVisible();
  await passDesert(page);
  await expect(page.getByRole("button", { name: "Começar a lição" })).toHaveCount(0);
  await page.getByRole("main").getByRole("button", { name: "Preciso de ajuda agora" }).click();
  await expect(page.getByRole("dialog", { name: "Preciso de ajuda agora" })).toBeVisible();
  await page.goto("/day/1");
  await expect(page.getByRole("button", { name: "Tenho 18 anos ou mais" })).toBeVisible();
});

test("RF-10 CA4: closing on item 3 and coming back returns to item 3", async ({ page }) => {
  await page.goto("/day/1");
  await declareAndSkipOnboarding(page);
  await passDesert(page);
  await page.getByRole("button", { name: "Começar a lição" }).click();
  // The invitation screen, then items 1 and 2 (the Items come before the Microlição: cold pre-test).
  for (let i = 0; i < 3; i++) await playStep(page);
  await expect(page.getByText("Passo 4 de 11")).toBeVisible();
  const prompt = await page.getByRole("main").getByRole("heading", { level: 2 }).textContent();
  await expect.poll(async () => ((await readProfileStore(page, "lesson_resume")) as { step: number }[])[0]?.step).toBe(3);
  await page.reload();
  await expect(page.getByText("Passo 4 de 11")).toBeVisible();
  await expect(page.getByRole("main").getByRole("heading", { level: 2 })).toHaveText(prompt ?? "");
});

test("RN-28: Tentar de novo changes nothing recorded; I27: no timer", async ({ page }) => {
  await page.goto("/day/1");
  await declareAndSkipOnboarding(page);
  await passDesert(page);
  await page.getByRole("button", { name: "Começar a lição" }).click();
  for (let i = 0; i < 2; i++) await playStep(page);
  // Item 2 (numeric), right after the invitation and item 1: a wrong answer, then another.
  await expect(page.getByText("Passo 3 de 11")).toBeVisible();
  await page.getByLabel("Sua resposta").fill("0,01");
  await page.getByRole("button", { name: "Responder" }).click();
  await expect(page.getByText("Ainda não. Veja por quê:")).toBeVisible();
  await expect(page.getByRole("timer")).toHaveCount(0);
  await expect(page.getByRole("main")).not.toContainText(/\d{1,2}:\d{2}/);
  await page.getByRole("button", { name: "Tentar de novo" }).click();
  await page.getByLabel("Sua resposta").fill("999");
  await page.getByRole("button", { name: "Responder" }).click();
  const resume = (await readProfileStore(page, "lesson_resume")) as { answers: Record<string, { response_raw: string }> }[];
  expect(resume[0]?.answers["2"]?.response_raw).toBe("0,01");
});

test("RF-10 CA1: the 3-minute version plays short_slots and records variant short", async ({ page }) => {
  await page.goto("/day/1");
  await declareAndSkipOnboarding(page);
  await page.getByRole("button", { name: "Versão de 3 minutos" }).click();
  // Invitation, items 1 and 2, then two shortcut screens.
  await expect(page.getByText("Passo 1 de 5")).toBeVisible();
  await expect(page.getByText("Duas contas rápidas. Faça do seu jeito, de cabeça. Pode tocar em \"Não sei\".")).toBeVisible();
  await playUntilEnd(page);
  await expect(page.getByText(/^Você praticou: /)).toBeVisible();
  const queue = (await readProfileStore(page, "sync_queue")) as QueuedAttempt[];
  expect(queue[0]?.payload).toMatchObject({ kind: "lesson", variant: "short" });
  expect(queue[0]?.payload.answers.map((a) => a.slot)).toEqual([1, 2]);
});

test("RF-30 CA5: persist() is asked once, after the first lesson; the answer stays in evolum-meta", async ({ page }) => {
  await page.addInitScript(() => {
    const w = window as unknown as { persistCalls: number };
    w.persistCalls = Number(sessionStorage.getItem("persistCalls") ?? 0);
    Object.defineProperty(navigator.storage, "persist", {
      value: async () => {
        w.persistCalls += 1;
        sessionStorage.setItem("persistCalls", String(w.persistCalls));
        return false;
      },
    });
  });
  await page.goto("/day/1");
  await declareAndSkipOnboarding(page);
  await page.getByRole("button", { name: "Versão de 3 minutos" }).click();
  await playUntilEnd(page);
  await expect.poll(() => page.evaluate(() => (window as unknown as { persistCalls: number }).persistCalls)).toBe(1);

  // A second lesson does not ask again.
  await page.goto("/day/1");
  await page.getByRole("button", { name: "Fazer de novo" }).click();
  await page.getByRole("button", { name: "Versão de 3 minutos" }).click();
  await playUntilEnd(page);
  await expect(page.getByRole("heading", { name: "Agora, fora da tela" })).toBeVisible();
  expect(await page.evaluate(() => (window as unknown as { persistCalls: number }).persistCalls)).toBe(1);

  const persisted = await page.evaluate(
    () =>
      new Promise((resolve) => {
        const req = indexedDB.open("evolum-meta");
        req.onsuccess = () => {
          const get = req.result.transaction("session_state").objectStore("session_state").get("storage_persisted");
          get.onsuccess = () => resolve(get.result);
        };
      }),
  );
  expect(persisted).toBe(false);
});

test("axe: Day 1 screens (declaration, onboarding, item, feedback, end)", async ({ page }) => {
  await page.goto("/day/1");
  await expect(page.getByRole("button", { name: "Tenho 18 anos ou mais" })).toBeVisible();
  await expectNoViolations(page);
  await page.getByRole("button", { name: "Tenho 18 anos ou mais" }).click();
  await page.getByRole("button", { name: "Pular a história" }).click();
  await expect(page.getByRole("heading", { name: "Esta é a sua Casa" })).toBeVisible();
  await expectNoViolations(page);
  await page.getByRole("button", { name: "Continuar" }).click();
  await expect(page.getByRole("heading", { name: "Como prefere aprender?" })).toBeVisible();
  await expectNoViolations(page);
  await page.getByRole("button", { name: "Pular" }).click();
  await expectNoViolations(page);
  await page.getByRole("button", { name: "Versão de 3 minutos" }).click();
  await expectNoViolations(page);
  // The invitation screen, then item 1.
  await page.getByRole("button", { name: "Continuar" }).click();
  await expectNoViolations(page);
  await page.getByRole("button", { name: "Não sei" }).click();
  await expectNoViolations(page);
  await page.getByRole("button", { name: "Seguir" }).click();
  await playUntilEnd(page);
  await expectNoViolations(page);
});

for (const mode of ["calm", "reduced"] as const) {
  test(`RNF-18, I28: the lesson player moves nothing (${mode === "calm" ? "Modo calmo" : "prefers-reduced-motion"})`, async ({ page }) => {
    if (mode === "reduced") await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/day/1");
    await declareAndSkipOnboarding(page);
    if (mode === "calm") {
      await setCalmMode(page);
      await page.reload();
      await expect(page.locator("html")).toHaveAttribute("data-calm", "true");
    }
    const still = async () => {
      await page.waitForTimeout(300);
      expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
    };
    await page.getByRole("button", { name: "Versão de 3 minutos" }).click();
    await still();
    // The invitation screen, then item 1.
    await page.getByRole("button", { name: "Continuar" }).click();
    await page.getByRole("button", { name: "Não sei" }).click();
    await still();
    await page.getByRole("button", { name: "Seguir" }).click();
    await playUntilEnd(page);
    await still();
  });
}
