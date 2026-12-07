import type { LessonPack, ManifestPath, PackManifest } from "@evolum/content/domain";
import { projectMap, type MapCatalog } from "@evolum/economy/domain";
import { describe, expect, it } from "vitest";
import { ADULT_VIEWER, mapCatalog, mapFacts, mapLabels, type DoneDay, type MapDayPack } from "./facts";

const path = (over: Partial<ManifestPath> = {}): ManifestPath => ({
  title: "Renovar a Mente",
  subject: "vida_pratica",
  audience: ["adult"],
  difficulty: 2,
  symbol: "sprout",
  color: "#1f5f3f",
  guide: null,
  day_count: 3,
  segments: [{ id: "t1", title: "Primeiro trecho", days: [1, 3], boss_day: 3, treasure: "lupa" }],
  days: {},
  ...over,
});

const manifest = (paths: Record<string, ManifestPath>): PackManifest => ({ format: 2, draft: true, paths, treasures: {}, guides: {}, art: {} });

const pack = (code: string, day: number, over: Record<string, unknown> = {}): MapDayPack => ({
  path: code,
  dayNumber: day,
  pack: { kind: "lesson", title: `Título ${day}`, lesson: { content_warning: false }, ...over } as unknown as LessonPack,
});

const packs = [pack("a", 1, { discovery: { id: "d-a1", caption: "Achei a primeira.", art: null } }), pack("a", 2, { discovery: { id: "d-a2", caption: "Achei a segunda.", art: null } }), pack("a", 3)];
const catalog: MapCatalog = mapCatalog(manifest({ a: path(), b: path({ segments: [] }) }), packs);

const done = (p: string, day: number, doneAt: string | null, via: DoneDay["via"] = "lesson"): DoneDay => ({ path: p, day, doneAt, via });
const sources = (doneDays: DoneDay[], lessonDays: string[] = ["a:1", "a:2", "a:3"]) => ({ catalog, done: doneDays, started: [], lessonDays: new Set(lessonDays) });

describe("map catalog from the manifest v2", () => {
  it("keeps the manifest order, the segments with Guardião and Treasure, and the Discoveries of the packs", () => {
    expect(catalog.paths.map((p) => p.code)).toEqual(["a", "b"]);
    expect(catalog.paths[0]?.segments).toEqual([{ id: "t1", days: [1, 3], bossDay: 3, treasure: "lupa" }]);
    expect(catalog.paths[0]?.discoveries).toEqual({ 1: "d-a1", 2: "d-a2" });
    expect(catalog.paths[1]?.discoveries).toEqual({});
  });

  it("reads a manifest without the J6 fields defensively", () => {
    const old = mapCatalog(manifest({ a: { ...path(), segments: [{ id: "t1", title: "T", days: [1, 3] } as never] } }), [pack("a", 1)]);
    expect(old.paths[0]?.segments).toEqual([{ id: "t1", days: [1, 3], bossDay: null, treasure: null }]);
    expect(mapCatalog(null, [])).toEqual({ paths: [] });
  });

  it("labels: titles, warnings and captions; a Treasure without name keeps its id on screen", () => {
    const labels = mapLabels(manifest({ a: path() }), packs, {});
    expect(labels.paths.a?.days[1]).toEqual({ title: "Título 1", warning: false });
    expect(labels.paths.a?.segments).toEqual({ t1: "Primeiro trecho" });
    expect(labels.discoveries).toEqual({ "d-a1": "Achei a primeira.", "d-a2": "Achei a segunda." });
  });
});

describe("map facts (RN-114, Quem monta os fatos)", () => {
  it("IJ-19: Days done in the order 2 then 1 appear in the Caderno as 2, 1", () => {
    const facts = mapFacts(sources([done("a", 1, "2026-12-06T10:00:00.000Z"), done("a", 2, "2026-12-05T10:00:00.000Z")]));
    const map = projectMap(catalog, facts, ADULT_VIEWER);
    expect(map.notebook.map((page) => page.id)).toEqual(["d-a2", "d-a1"]);
  });

  it("IJ-19: a migrated v1 fixture (no done_at) gives a stable order: catalog, then Day; null goes first", () => {
    const v1 = [done("a", 2, null), done("b", 1, null), done("a", 1, null)];
    const later = done("a", 3, "2026-12-06T10:00:00.000Z");
    const forward = mapFacts(sources([...v1, later]));
    const backward = mapFacts(sources([later, ...[...v1].reverse()]));
    expect(forward).toEqual(backward);
    expect(forward.map((fact) => `${fact.path}:${fact.day}`)).toEqual(["a:1", "a:2", "b:1", "a:3"]);
  });

  it("ties on the same instant break by catalog order, then Day number", () => {
    const at = "2026-12-06T10:00:00.000Z";
    expect(mapFacts(sources([done("b", 1, at), done("a", 2, at), done("a", 1, at)])).map((f) => `${f.path}:${f.day}`)).toEqual(["a:1", "a:2", "b:1"]);
  });

  it("condition 3: a rest chosen on a lesson Day never makes it done, so it never keeps the Treasure", () => {
    const facts = mapFacts(sources([done("a", 3, "2026-12-06T10:00:00.000Z", "rest")]));
    expect(facts).toEqual([]);
    const map = projectMap(catalog, facts, ADULT_VIEWER);
    expect(map.regions[0]?.segments[0]?.treasure).toEqual({ id: "lupa", kept: false });
  });

  it("condition 1: a Day of pause done (RN-27) is done; a lesson done (RN-02) keeps the Treasure", () => {
    const facts = mapFacts(sources([done("a", 2, "2026-12-05T10:00:00.000Z", "rest"), done("a", 3, "2026-12-06T10:00:00.000Z")], ["a:1", "a:3"]));
    expect(facts.map((f) => `${f.type}:${f.path}:${f.day}`)).toEqual(["day_done:a:2", "day_done:a:3"]);
    const map = projectMap(catalog, facts, ADULT_VIEWER);
    expect(map.regions[0]?.segments[0]?.treasure?.kept).toBe(true);
    expect(map.notebook.map((page) => page.kind)).toEqual(["discovery", "treasure"]);
  });

  it("condition 2: the sources carry no faith field, so faith never makes a fact", () => {
    expect(Object.keys(sources([]))).toEqual(["catalog", "done", "started", "lessonDays"]);
  });

  it("a resume point is in progress and never demotes a done Stop (I38)", () => {
    const facts = mapFacts({ ...sources([done("a", 1, "2026-12-06T10:00:00.000Z")]), started: [{ path: "a", day: 1 }, { path: "a", day: 2 }] });
    const stops = projectMap(catalog, facts, ADULT_VIEWER).regions[0]?.segments[0]?.stops;
    expect(stops?.map((s) => s.state)).toEqual(["done", "in_progress", "new"]);
  });

  it("the same Day done twice counts once, at its first instant", () => {
    const facts = mapFacts(sources([done("a", 1, "2026-12-07T10:00:00.000Z"), done("a", 2, "2026-12-06T10:00:00.000Z"), done("a", 1, "2026-12-05T10:00:00.000Z", "rest")], ["a:2"]));
    expect(facts.map((f) => `${f.path}:${f.day}`)).toEqual(["a:1", "a:2"]);
  });
});
