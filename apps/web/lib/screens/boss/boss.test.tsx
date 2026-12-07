import type { LessonPack, PackItem } from "@evolum/content/domain";
import { isLessonComplete, recordFirstAnswer } from "@evolum/learning/domain";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import type { FirstAnswer, LessonResume } from "../../local/profile-db";
import { Listen } from "../../speech/listen";
import { DiscernmentView } from "../lesson/discernment-view";
import { ItemView } from "../lesson/item-view";
import { MicrolessonScreen } from "../lesson/microlesson-screen";
import { explanationOf, lessonSteps, toPlayable } from "../lesson/playable";
import { bossSteps, canAskHint, frameStart, hintsOf, hintText, type BossStep } from "./boss-flow";
import { BossPlayer, BossStage } from "./boss-player";
import { attemptStore, type BossKit } from "./store";

/*
 * J6, RF-44 to RF-56: the Guardião player on a fixture shaped like a boss Day (Aquecimento of two `pre` slots, a frame
 * from slot 3). The real Day 8 is played end to end in e2e/boss.spec.ts, its order read from the pack.
 */

const item = (slot: number, role: "pre" | "none", code: string, itemType: "choice" | "numeric"): PackItem =>
  ({
    slot,
    source: "template",
    activity_kind: "knowledge",
    item_type: itemType,
    competency: code,
    assessment_role: role,
    template: { code, version: 1 },
  }) as unknown as PackItem;

const pack = {
  path: "renovar-a-mente",
  day_number: 8,
  kind: "lesson",
  title: "Dia do Guardião",
  competencies: [
    { code: "preco_por_unidade", axis: "M", label: "Preço por unidade", reviewable: true },
    { code: "porcentagem_ancora", axis: "M", label: "Porcentagem", reviewable: true },
  ],
  mission: { code: "m", main: { text: "Compare dois preços." } },
  lesson: {
    purpose: "Para escolher a oferta mais barata.",
    screens: [
      { id: "s1", text: "Divida o preço pelo peso." },
      { id: "s2", text: "Pode pedir pista e pode pular." },
    ],
    short_screens: [{ id: "c1", text: "Preço por quilo." }],
    items: [
      item(1, "pre", "preco_por_unidade", "choice"),
      item(2, "pre", "porcentagem_ancora", "numeric"),
      item(3, "none", "preco_por_unidade", "choice"),
      item(4, "none", "porcentagem_ancora", "numeric"),
    ],
    short_slots: [1, 2, 3],
  },
  boss_frame: {
    title: "A promoção que engana",
    screens: [
      { id: "g1", text: "Um folheto no mural.", art: null },
      { id: "g2", text: "Faça as contas com calma.", art: null },
    ],
    starts_at_slot: 3,
    treasure: "como-ler-uma-promocao",
    hints: [
      { slot: 3, steps: ["Compare o preço de 1 quilo.", "Divida o preço pelo peso.", { template_explanation: true }] },
      { slot: 4, steps: ["Ache 10%.", "Tire esse valor do preço.", { template_explanation: true }] },
    ],
  },
} as unknown as LessonPack;

const kinds = (steps: readonly BossStep[]) =>
  steps.map((step) =>
    step.type === "item" ? `item${step.item.slot}` : step.type === "frame" ? `frame${step.index}` : step.type === "screen" ? step.screen.id : "review",
  );

const resumeAt = (step: number, answers: Record<number, FirstAnswer> = {}, variant: "full" | "short" = "full"): LessonResume => ({
  key: "renovar-a-mente:8",
  path: "renovar-a-mente",
  day_number: 8,
  content_hash: "h",
  attempt_id: "018f0000-0000-7000-8000-000000000001",
  started_at: "2026-12-06T10:00:00.000Z",
  variant,
  step,
  answers,
  review: null,
});

const dontKnow = (slot: number, competency: string): FirstAnswer => ({
  slot,
  purpose: "core",
  competency,
  item_ref: `${competency}@1`,
  seed: 1,
  response_raw: null,
  response_normalized: null,
  dont_know: true,
  is_correct: false,
  error_code: null,
  instance: `${competency}@1#1`,
  answered_at: "2026-12-06T10:01:00.000Z",
});

function makeKit(): BossKit {
  return {
    ItemView,
    MicrolessonScreen,
    DiscernmentView,
    Listen,
    toPlayable,
    explanationOf,
    lessonSteps,
    recordFirstAnswer,
    start: vi.fn(async (variant) => ({ ...resumeAt(0, {}, variant), review: { competency: "x" } as never })),
    save: vi.fn(),
    complete: vi.fn(async () => ({ practiced: [], firstLesson: false })),
    loadTreasure: vi.fn(async () => null),
  };
}

const fullSteps = (frameOn: boolean) => bossSteps(pack, lessonSteps(pack, "full", false), frameOn);

/** One step of the Day, as the player shows it once it is playing (the waiting card aside). */
function render(step: number, options: { frameOff?: boolean; answers?: Record<number, FirstAnswer> } = {}) {
  const frameOn = !options.frameOff;
  return renderToStaticMarkup(
    <BossStage
      pack={pack}
      kit={makeKit()}
      resume={resumeAt(step, options.answers)}
      steps={fullSteps(frameOn)}
      treasure={null}
      frameOn={frameOn}
      listen={false}
      finishing={false}
      onSave={() => undefined}
      onNext={() => undefined}
    />,
  );
}

const indexOf = (frameOn: boolean, name: string) => kinds(fullSteps(frameOn)).indexOf(name);

describe("order of a Guardião Day (RF-44, RN-145)", () => {
  it("Aquecimento first, then the title and the opening screens, then the Microlição, then the frame Items", () => {
    expect(kinds(fullSteps(true))).toEqual(["item1", "item2", "frame0", "frame1", "s1", "s2", "item3", "item4"]);
    expect(frameStart(fullSteps(true))).toBe(2);
  });

  it("keeps the order in the 3-minute version", () => {
    expect(kinds(bossSteps(pack, lessonSteps(pack, "short", false), true))).toEqual(["item1", "item2", "frame0", "frame1", "c1", "item3"]);
  });

  it("with the Moldura off the Day is a common Parada: no frame step (RF-56)", () => {
    expect(kinds(fullSteps(false))).toEqual(["item1", "item2", "s1", "s2", "item3", "item4"]);
    expect(frameStart(fullSteps(false))).toBeNull();
  });
});

describe("hints (RF-44, RN-144)", () => {
  it("no hint before the first answer; then the three steps, one at a time", () => {
    expect(canAskHint(false, 0)).toBe(false);
    expect(canAskHint(true, 0)).toBe(true);
    expect(canAskHint(true, 2)).toBe(true);
    expect(canAskHint(true, 3)).toBe(false);
  });

  it("step 3 may show the Template explanation whole", () => {
    const steps = hintsOf(pack, 3);
    expect(steps?.map((step) => hintText(step, "explicação do Template"))).toEqual([
      "Compare o preço de 1 quilo.",
      "Divida o preço pelo peso.",
      "explicação do Template",
    ]);
    expect(hintsOf(pack, 1)).toBeNull();
  });

  it("the hint button is not in the DOM before the first answer, and is after it", () => {
    const at = indexOf(true, "item3");
    expect(render(at)).not.toContain("Me dá uma pista");
    expect(render(at, { answers: { 3: dontKnow(3, "preco_por_unidade") } })).toContain("Me dá uma pista");
  });

  it("the Aquecimento has no hint, no frame title and no announcement", () => {
    const html = render(indexOf(true, "item1"), { answers: { 1: dontKnow(1, "preco_por_unidade") } });
    expect(html).not.toContain("Me dá uma pista");
    expect(html).not.toContain("A promoção que engana");
    expect(html).not.toContain("Ao concluir");
  });
});

describe("the frame (RF-44, I39)", () => {
  it("shows the title on the opening screens", () => {
    expect(render(indexOf(true, "frame0"))).toContain("A promoção que engana");
  });

  it("'Pular o Guardião' is a plain link to the Mapa, from the Aquecimento on: it records nothing (CA4, CA8)", () => {
    for (const name of ["item1", "frame0", "s1", "item3"]) {
      const html = render(indexOf(true, name));
      expect(html).toMatch(/<a[^>]*href="\/learn"[^>]*>Pular o Guardião<\/a>/);
    }
  });

  it("no timer, lives, energy, score, counter or defeat inside the frame", () => {
    const html = render(indexOf(true, "item3"));
    expect(html).not.toMatch(/vida|cronômetro|energia|pontos|pontuação|derrota|game over|Passo \d/i);
  });

  it("coming back in the middle shows the waiting sentence, and skip (CA3)", () => {
    const html = renderToStaticMarkup(
      <BossPlayer
        pack={pack}
        contentHash="h"
        kit={makeKit()}
        resume={resumeAt(indexOf(true, "item4"))}
        replay={false}
        frameOff={false}
        listen={false}
        onMission={() => undefined}
      />,
    );
    expect(html).toContain("O Guardião espera sem pressa. Seu caminho até aqui está guardado.");
    expect(html).toContain("Pular o Guardião");
  });

  it("a replay never resumes a saved point and starts at the beginning (RF-55)", () => {
    const html = renderToStaticMarkup(
      <BossPlayer
        pack={pack}
        contentHash="h"
        kit={makeKit()}
        resume={resumeAt(indexOf(true, "item4"))}
        replay
        frameOff={false}
        listen={false}
        onMission={() => undefined}
      />,
    );
    expect(html).toContain("Começar a lição");
    expect(html).not.toContain("espera sem pressa");
  });
});

describe("frame_off (RF-56)", () => {
  const form = (html: string) => /<form[\s\S]*<\/form>/.exec(html)?.[0];

  it("the Item's DOM is the same with and without the Moldura (CA1)", () => {
    const on = form(render(indexOf(true, "item3")));
    const off = form(render(indexOf(false, "item3"), { frameOff: true }));
    expect(on).toBeDefined();
    expect(on).toBe(off);
  });

  it("no frame title, no skip and no hint with the Moldura off", () => {
    const html = render(indexOf(false, "item3"), { frameOff: true, answers: { 3: dontKnow(3, "preco_por_unidade") } });
    expect(html).not.toContain("A promoção que engana");
    expect(html).not.toContain("Pular o Guardião");
    expect(html).not.toContain("Me dá uma pista");
  });
});

describe("Tesouro and replay (RF-45, RF-55, RN-116, RN-119)", () => {
  it("only 'Não sei' completes the lesson, so the Tesouro is kept", () => {
    const answered = pack.lesson!.items.map((i) => dontKnow(i.slot, i.competency ?? ""));
    const slots = pack.lesson!.items.map((i) => ({ slot: i.slot, activityKind: i.activity_kind }));
    expect(answered.every((a) => a.dont_know)).toBe(true);
    expect(
      isLessonComplete(
        slots,
        pack.lesson!.short_slots,
        "full",
        answered.map((a) => a.slot),
      ),
    ).toBe(true);
  });

  it("playing writes through the device like any lesson", async () => {
    const kit = makeKit();
    const store = attemptStore(kit, pack, false);
    store.save(resumeAt(1));
    await store.complete(resumeAt(1));
    expect(kit.save).toHaveBeenCalledTimes(1);
    expect(kit.complete).toHaveBeenCalledTimes(1);
  });

  it("replay writes nothing: no lesson_resume, no attempt, no queue, no review", async () => {
    const kit = makeKit();
    const store = attemptStore(kit, pack, true);
    const started = await store.start("full");
    expect(started.review).toBeNull();
    store.save({ ...started, step: 3 });
    const outcome = await store.complete({ ...started, answers: { 1: dontKnow(1, "preco_por_unidade") } });
    expect(kit.save).not.toHaveBeenCalled();
    expect(kit.complete).not.toHaveBeenCalled();
    expect(outcome.practiced).toEqual(["Preço por unidade"]);
  });
});
