import type { LessonPack, ManifestPath, PackItem, PackManifest } from "@evolum/content/domain";
import type { BrowserContext } from "@playwright/test";

/*
 * Synthetic packs for the E6 tests that need Days the slice does not have yet (3, 7, 8, a Day with a content
 * warning). Served with page routes; the service worker is blocked in these tests so the routes see every request.
 */

/** Code of the synthetic second Trilha of the J3 tests. */
export const SECOND_PATH = "segunda-trilha";

const mission = (day: number): LessonPack["mission"] => ({
  code: `d${day}.fixture`,
  when: null,
  duration_minutes: 2,
  main: { text: `Missão de teste do Dia ${day}.`, costs_money: false, leaves_home: false, requires_contact: false },
  variants: { no_cost: { text: "Variante sem custo de teste.", costs_money: false, leaves_home: false, requires_contact: false } },
  unsent_only: false,
  letter: null,
  religious_component: "none",
  sensitive_flags: [],
});

const choice = (slot: number, competency: string, id: string): PackItem => ({
  slot,
  source: "authored",
  id,
  item_type: "choice",
  activity_kind: "knowledge",
  competency,
  assessment_role: "none",
  prompt: `Pergunta ${id}?`,
  options: ["Certa", "Errada"],
  answer: 0,
  explanation: "Porque sim, no teste.",
});

function lesson(day: number, items: PackItem[], competencies: LessonPack["competencies"], contentWarning = false): LessonPack {
  return {
    format: 2,
    draft: true,
    path: "renovar-a-mente",
    day_number: day,
    kind: "lesson",
    title: `Dia de teste ${day}`,
    regime: "techne",
    axes: ["E"],
    confessional: false,
    sensitive_topic: false,
    lesson: {
      id: `d${day}`,
      purpose: "Serve para testar.",
      screens: [{ id: `d${day}-s1`, text: "Uma ideia por tela." }],
      short_screens: [{ id: `d${day}-c1`, text: "Resumo." }],
      items,
      short_slots: items.slice(0, 2).map((i) => i.slot),
      tradition: "evolum",
      layer: "metodo",
      references: [],
      sensitive_flags: [],
      promise_disclaimer: false,
      content_warning: contentWarning,
      safety_gate: false,
      forgiveness_first_screen: null,
      sefirot_link: null,
    },
    rest_screens: null,
    mission: mission(day),
    optional_block: null,
    word: null,
    rest_desert: null,
    competencies,
    reviews: [],
  };
}

const plain = (day: number, contentWarning = false) =>
  lesson(day, [1, 2, 3].map((slot) => choice(slot, `fixture.d${day}`, `d${day}.q${slot}`)), [{ code: `fixture.d${day}`, axis: "E", label: `Tema do Dia ${day}`, reviewable: false }], contentWarning);

/** Day 3: one competency the build marked reviewable (RN-29) and one it did not. */
const day3 = lesson(
  3,
  [choice(1, "fixture.revisavel", "d3.q1"), choice(2, "fixture.revisavel", "d3.q2"), choice(3, "fixture.revisavel", "d3.q3"), choice(4, "fixture.nao_revisavel", "d3.q4")],
  [
    { code: "fixture.nao_revisavel", axis: "E", label: "Tema não revisável", reviewable: false },
    { code: "fixture.revisavel", axis: "E", label: "Tema revisável", reviewable: true },
  ],
);

const day7: LessonPack = {
  ...plain(7),
  kind: "rest",
  title: "Dia de pausa",
  regime: null,
  axes: [],
  lesson: null,
  rest_screens: [{ id: "d7-s1", text: "Hoje é dia de pausa." }],
  competencies: [],
};

const PACKS: Record<number, LessonPack> = { 3: day3, 7: day7, 8: plain(8), 10: plain(10, true), 11: plain(11), 12: plain(12) };

const manifestPath = (title: string, dayCount: number, days: Record<string, string>): ManifestPath => ({
  title,
  subject: "vida_pratica",
  audience: ["adult"],
  difficulty: 1,
  symbol: "sprout",
  color: "#1f5f3f",
  guide: null,
  day_count: dayCount,
  segments: [{ id: "trecho", title: "Trecho", days: [1, dayCount], boss_day: null, treasure: null }],
  days,
});

/** Day 1 of the second, synthetic Trilha (J3): a draft visible only through these test routes. */
const otherDay1: LessonPack = { ...plain(1), path: SECOND_PATH, title: "Dia de teste da segunda Trilha" };

/**
 * Serves a manifest v2 with `days` of Renovar a Mente and their packs; `packsOnline()` false makes every /packs
 * request fail. `secondPath` adds a second draft Trilha with only a Day 1, as in the J3 "ready when".
 */
export async function servePacks(context: BrowserContext, days: number[], options: { secondPath?: boolean } = {}) {
  let online = true;
  const manifest: PackManifest = {
    format: 2,
    draft: true,
    paths: {
      "renovar-a-mente": manifestPath("Renovar a Mente", 21, Object.fromEntries(days.map((d) => [String(d), `fixture-${d}`]))),
      ...(options.secondPath ? { [SECOND_PATH]: manifestPath("Segunda Trilha", 5, { "1": "fixture-second-1" }) } : {}),
    },
    treasures: {},
    guides: {},
    art: {},
  };
  await context.route(/\/packs\/.*\.json$/, async (route) => {
    if (!online) return route.abort("internetdisconnected");
    const url = new URL(route.request().url());
    if (url.pathname === "/packs/manifest.json") return route.fulfill({ json: manifest });
    if (url.pathname === "/packs/fixture-second-1.json") return route.fulfill({ json: otherDay1 });
    const day = Number(/fixture-(\d+)\.json$/.exec(url.pathname)?.[1]);
    const pack = PACKS[day];
    return pack ? route.fulfill({ json: pack }) : route.fulfill({ status: 404 });
  });
  return {
    setOnline(value: boolean) {
      online = value;
    },
  };
}
