import fc from "fast-check";
import { describe, expect, expectTypeOf, it } from "vitest";
import { mapContains, projectMap, type MapCatalog, type MapFact, type MapViewer, type NodeState } from "./map.ts";
import { projectTree, treeContains, type TreeFact } from "./tree.ts";

const ADULT: MapViewer = { band: "adult", garden: true };
const CHILD: MapViewer = { band: "child_10_12", garden: false };

const CATALOG: MapCatalog = {
  paths: [
    {
      code: "renovar-a-mente",
      audience: ["adult"],
      dayCount: 10,
      segments: [
        { id: "t1", days: [1, 8], bossDay: 8, treasure: "mapa-do-troco" },
        { id: "t2", days: [9, 10], bossDay: null, treasure: null },
      ],
      discoveries: { 2: "moeda-antiga", 8: "farol" },
    },
    {
      code: "raciocinio",
      audience: ["child_10_12", "teen_13_17", "adult"],
      dayCount: 5,
      segments: [{ id: "r1", days: [1, 5], bossDay: 5, treasure: "compasso" }],
      discoveries: { 1: "triangulo" },
    },
  ],
};

const pathCode = fc.constantFrom("renovar-a-mente", "raciocinio");
const mapFact: fc.Arbitrary<MapFact> = fc.record({
  type: fc.constantFrom("day_done" as const, "day_started" as const),
  path: pathCode,
  day: fc.integer({ min: 1, max: 10 }),
});

const stops = (state: ReturnType<typeof projectMap>) => state.regions.flatMap((r) => r.segments.flatMap((s) => s.stops.map((stop) => ({ path: r.path, ...stop }))));
const RUNS = { numRuns: 1000 };

describe("projectMap", () => {
  it("I38: NodeState has no locked state", () => {
    expectTypeOf<NodeState>().toEqualTypeOf<"new" | "in_progress" | "done">();
  });

  it("zero facts: every Stop of every visible Region is there, new, and none is closed (I1, I38)", () => {
    const state = projectMap(CATALOG, [], ADULT);
    expect(state.regions.map((r) => r.path)).toEqual(["renovar-a-mente", "raciocinio"]);
    expect(stops(state)).toHaveLength(15);
    expect(stops(state).every((stop) => stop.state === "new" && stop.discovery === null)).toBe(true);
    expect(state.notebook).toEqual([]);
  });

  it("I5 with I38: one property test for the Árvore and the Mapa together (1,000 random sequences)", () => {
    // One sequence of device events drives both projections, as the app does.
    const event = fc.oneof(
      mapFact.map((fact) => ({ map: fact, tree: null as TreeFact | null })),
      fc.record({ code: fc.constantFrom("d01.troco", "d02.preco"), status: fc.constantFrom("fiz" as const, "tentei" as const, "nao_deu" as const) }).map(({ code, status }) => ({
        map: null as MapFact | null,
        tree: { type: "mission_marked", missionCode: code, status } as TreeFact,
      })),
    );
    fc.assert(
      fc.property(fc.array(event, { maxLength: 40 }), (events) => {
        const mapFacts = (n: number) => events.slice(0, n).flatMap((e) => (e.map ? [e.map] : []));
        const treeFacts = (n: number) =>
          events.slice(0, n).flatMap((e): TreeFact[] =>
            e.tree ? [e.tree] : e.map?.type === "day_done" ? [{ type: "lesson_completed", axes: ["M"], regime: "techne", confessional: false, competencies: [] }] : [],
          );
        for (let i = 0; i < events.length; i += 1) {
          expect(mapContains(projectMap(CATALOG, mapFacts(i + 1), ADULT), projectMap(CATALOG, mapFacts(i), ADULT))).toBe(true);
          expect(treeContains(projectTree(treeFacts(i + 1)), projectTree(treeFacts(i)))).toBe(true);
        }
        expect(projectTree(treeFacts(events.length)).water).toBe(true);
      }),
      RUNS,
    );
  });

  it("I46 / I3: the same facts in any order give the same Stops and Treasures (no dates, no chance)", () => {
    fc.assert(
      fc.property(fc.array(mapFact, { maxLength: 30 }).chain((facts) => fc.tuple(fc.constant(facts), fc.shuffledSubarray(facts, { minLength: facts.length }))), ([facts, shuffled]) => {
        const a = projectMap(CATALOG, facts, ADULT);
        const b = projectMap(CATALOG, shuffled, ADULT);
        expect(b.regions).toEqual(a.regions);
        // The notebook keeps the order things happened (RN-118); as a set it is the same.
        expect(new Set(b.notebook.map((p) => JSON.stringify(p)))).toEqual(new Set(a.notebook.map((p) => JSON.stringify(p))));
      }),
      RUNS,
    );
  });

  it("RF-43 CA3: a done Stop never goes back, even if a later resume point appears", () => {
    const state = projectMap(CATALOG, [
      { type: "day_done", path: "renovar-a-mente", day: 1 },
      { type: "day_started", path: "renovar-a-mente", day: 1 },
      { type: "day_started", path: "renovar-a-mente", day: 2 },
    ], ADULT);
    const [d1, d2] = stops(state);
    expect(d1?.state).toBe("done");
    expect(d2?.state).toBe("in_progress");
  });

  it("RN-116 / I40: the Treasure is announced before and kept when the Guardião's Day is done", () => {
    const before = projectMap(CATALOG, [], ADULT);
    expect(before.regions[0]?.segments[0]?.treasure).toEqual({ id: "mapa-do-troco", kept: false });
    const after = projectMap(CATALOG, [{ type: "day_done", path: "renovar-a-mente", day: 8 }], ADULT);
    expect(after.regions[0]?.segments[0]?.treasure).toEqual({ id: "mapa-do-troco", kept: true });
    expect(stops(after).find((s) => s.path === "renovar-a-mente" && s.day === 8)).toMatchObject({ boss: true, state: "done", discovery: "farol" });
  });

  it("RN-117 / RN-118: a Stop reveals its fixed Discovery when done; the notebook has only found pages, in the order found", () => {
    const state = projectMap(CATALOG, [
      { type: "day_done", path: "renovar-a-mente", day: 8 },
      { type: "day_done", path: "raciocinio", day: 1 },
      { type: "day_done", path: "renovar-a-mente", day: 2 },
      { type: "day_done", path: "renovar-a-mente", day: 2 },
    ], ADULT);
    expect(state.notebook).toEqual([
      { kind: "discovery", id: "farol", path: "renovar-a-mente", day: 8 },
      { kind: "treasure", id: "mapa-do-troco", path: "renovar-a-mente" },
      { kind: "discovery", id: "triangulo", path: "raciocinio", day: 1 },
      { kind: "discovery", id: "moeda-antiga", path: "renovar-a-mente", day: 2 },
    ]);
  });

  it("RN-26: at most one Stop is suggested, and never a done one", () => {
    const facts: MapFact[] = [{ type: "day_done", path: "renovar-a-mente", day: 1 }];
    expect(stops(projectMap(CATALOG, facts, ADULT, { path: "renovar-a-mente", day: 2 })).filter((s) => s.suggested)).toHaveLength(1);
    expect(stops(projectMap(CATALOG, facts, ADULT, { path: "renovar-a-mente", day: 1 })).filter((s) => s.suggested)).toHaveLength(0);
  });

  it("RN-110: a profile sees only the Trilhas whose audience has its band; facts of other Trilhas are ignored", () => {
    const state = projectMap(CATALOG, [{ type: "day_done", path: "renovar-a-mente", day: 8 }], CHILD, { path: "renovar-a-mente", day: 2 });
    expect(state.regions.map((r) => r.path)).toEqual(["raciocinio"]);
    expect(state.notebook).toEqual([]);
    expect(stops(state).some((s) => s.suggested)).toBe(false);
  });

  it("FJ-21 / RN-130: the Jardim is beside the Árvore for an adult; a minor without faith on has none", () => {
    expect(projectMap(CATALOG, [], ADULT).garden).toBe(true);
    expect(projectMap(CATALOG, [], CHILD).garden).toBe(false);
  });

  it("a Trilha without segments yet is one segment with all its Days and no Guardião", () => {
    const state = projectMap({ paths: [{ code: "x", audience: ["adult"], dayCount: 3, segments: [], discoveries: {} }] }, [], ADULT);
    expect(state.regions[0]?.segments).toEqual([
      {
        id: "x:all",
        treasure: null,
        stops: [1, 2, 3].map((day) => ({ day, state: "new", suggested: false, boss: false, discovery: null })),
      },
    ]);
  });
});
