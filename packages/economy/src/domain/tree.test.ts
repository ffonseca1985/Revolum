import fc from "fast-check";
import { describe, expect, it } from "vitest";
import { projectTree, treeContains, type TreeFact, type TreeRegime } from "./tree.ts";

const regime = fc.constantFrom<TreeRegime | null>("techne", "ethos", "estudo_fe", "pratica_fe", null);
const axis = fc.constantFrom("M", "$", "E", "C", "A", "D");
const code = fc.constantFrom("troco.completar", "soma.compensacao", "porcentagem.ancora", "preco.por_unidade", "logica.condicional");
const mission = fc.constantFrom("d01.troco", "d02.preco", "d04.golpe", "d07.direito");

const fact: fc.Arbitrary<TreeFact> = fc.oneof(
  fc.record({
    type: fc.constant("lesson_completed" as const),
    axes: fc.array(axis, { maxLength: 3 }),
    regime,
    confessional: fc.boolean(),
    competencies: fc.array(fc.record({ code, axis }), { maxLength: 3 }),
  }),
  fc.record({ type: fc.constant("mission_marked" as const), missionCode: mission, status: fc.constantFrom("fiz" as const, "tentei" as const, "nao_deu" as const) }),
  fc.record({
    type: fc.constant("competency_mastered" as const),
    code,
    axis,
    reviewable: fc.boolean(),
    regime,
    confessional: fc.boolean(),
  }),
  fc.record({ type: fc.constant("faith_seen" as const), blockId: fc.constantFrom("h.jose", "h.rute", "p.silencio") }),
);

const RUNS = { numRuns: 1000 };

describe("projectTree", () => {
  it("RN-13: zero facts still gives water and nothing else", () => {
    expect(projectTree([])).toEqual({ water: true, roots: [], branches: [], leaves: [], garden: [] });
  });

  it("I5 / RN-17: every prefix of a sequence is contained in the next (1,000 random sequences)", () => {
    fc.assert(
      fc.property(fc.array(fact, { maxLength: 40 }), (facts) => {
        for (let i = 0; i < facts.length; i += 1) {
          const before = projectTree(facts.slice(0, i));
          const after = projectTree(facts.slice(0, i + 1));
          expect(treeContains(after, before)).toBe(true);
          expect(after.water).toBe(true);
        }
      }),
      RUNS,
    );
  });

  it("I46 / I3: the same facts in any order give the same tree (no dates, no chance)", () => {
    fc.assert(
      fc.property(fc.array(fact, { maxLength: 30 }).chain((facts) => fc.tuple(fc.constant(facts), fc.shuffledSubarray(facts, { minLength: facts.length }))), ([facts, shuffled]) => {
        expect(projectTree(shuffled)).toEqual(projectTree(facts));
      }),
      RUNS,
    );
  });

  it("RN-12: Tentei counts as Fiz, and a later Não deu keeps the root", () => {
    const tree = projectTree([
      { type: "mission_marked", missionCode: "d01.troco", status: "tentei" },
      { type: "mission_marked", missionCode: "d01.troco", status: "nao_deu" },
      { type: "mission_marked", missionCode: "d01.troco", status: "fiz" },
      { type: "mission_marked", missionCode: "d02.preco", status: "nao_deu" },
    ]);
    expect(tree.roots).toEqual(["d01.troco"]);
  });

  it("RN-14: a lesson grows a branch for each of its axes", () => {
    const tree = projectTree([
      { type: "lesson_completed", axes: ["M", "$"], regime: "techne", confessional: false, competencies: [{ code: "troco.completar", axis: "M" }] },
    ]);
    expect(tree.branches).toEqual([
      { axis: "$", practiced: [], leaves: [] },
      { axis: "M", practiced: ["troco.completar"], leaves: [] },
    ]);
  });

  it("RN-15 / RN-29: only a reviewable mastered competency grows a leaf", () => {
    const tree = projectTree([
      { type: "competency_mastered", code: "troco.completar", axis: "M", reviewable: true, regime: "techne", confessional: false },
      { type: "competency_mastered", code: "logica.condicional", axis: "M", reviewable: false, regime: "techne", confessional: false },
    ]);
    expect(tree.leaves).toEqual(["troco.completar"]);
  });

  it("I7: faith content never grows a branch or a leaf", () => {
    fc.assert(
      fc.property(fc.constantFrom<TreeRegime | null>("estudo_fe", "pratica_fe", null), fc.boolean(), (faithRegime, confessional) => {
        const facts: TreeFact[] = [
          { type: "lesson_completed", axes: ["E"], regime: faithRegime, confessional, competencies: [{ code: "x", axis: "E" }] },
          { type: "competency_mastered", code: "x", axis: "E", reviewable: true, regime: faithRegime, confessional },
          { type: "lesson_completed", axes: ["E"], regime: "ethos", confessional: true, competencies: [{ code: "y", axis: "E" }] },
        ];
        const tree = projectTree(facts);
        expect(tree.branches).toEqual([]);
        expect(tree.leaves).toEqual([]);
      }),
    );
  });

  it("RN-16: the garden lists blocks seen once, never a count", () => {
    const tree = projectTree([
      { type: "faith_seen", blockId: "h.rute" },
      { type: "faith_seen", blockId: "h.rute" },
      { type: "faith_seen", blockId: "h.jose" },
    ]);
    expect(tree.garden).toEqual(["h.jose", "h.rute"]);
  });

  it("RN-130: a minor's tree has water, branches and leaves, but no roots and no garden", () => {
    const facts: TreeFact[] = [
      { type: "mission_marked", missionCode: "d01.troco", status: "fiz" },
      { type: "faith_seen", blockId: "h.rute" },
      { type: "lesson_completed", axes: ["M"], regime: "techne", confessional: false, competencies: [{ code: "troco.completar", axis: "M" }] },
      { type: "competency_mastered", code: "troco.completar", axis: "M", reviewable: true, regime: "techne", confessional: false },
    ];
    const tree = projectTree(facts, "minor");
    expect(tree.water).toBe(true);
    expect(tree.roots).toEqual([]);
    expect(tree.garden).toBeNull();
    expect(tree.leaves).toEqual(["troco.completar"]);
  });
});
