/**
 * Projection of the Mapa (RN-114 to RN-118, Revisão 3 and 3.1). Pure, like `tree.ts`: it reads the catalog as plain
 * data (`MapCatalog`, built by apps/web from the manifest v2; this package never imports @evolum/content, IJ-7) and
 * the same local facts the Árvore reads. Nothing of the Mapa is stored (RN-114, RN-118).
 *
 * There is no locked state (I38): every Region and every Stop opens from the first day (I1). A Stop that is done
 * never goes back to new, and a kept Treasure never disappears (I5, I38). The result does not depend on dates (I46)
 * or on chance (I3, I40).
 */

/** Closed list (§2.1, Faixa etária). Never in a URL, event, header or pack name (AJ-20). */
export type AgeBand = "child_6_9" | "child_10_12" | "teen_13_17" | "adult";

export interface MapSegment {
  readonly id: string;
  /** First and last Day of the segment, inclusive (RN-115). */
  readonly days: readonly [number, number];
  /** The last Day of the segment when it ends with a Guardião (RN-115). */
  readonly bossDay: number | null;
  /** Fixed Treasure id; required with `bossDay` (RN-115, I40). */
  readonly treasure: string | null;
}

export interface MapCatalogPath {
  readonly code: string;
  readonly audience: readonly AgeBand[];
  readonly dayCount: number;
  /** Cover 1..dayCount without gap or repetition (RN-115, checked by content:check). Empty: one segment with all Days. */
  readonly segments: readonly MapSegment[];
  /** Day number → fixed Discovery id (RN-117). Same for everybody (I40). */
  readonly discoveries: Readonly<Record<number, string>>;
}

/** The published Trilhas in catalog order (RF-42 CA6). */
export interface MapCatalog {
  readonly paths: readonly MapCatalogPath[];
}

export type MapFact =
  /** A Day done: lesson done (RN-02) or Day of pause done (RN-27). */
  | { readonly type: "day_done"; readonly path: string; readonly day: number }
  /** A Day with a resume point (`lesson_resume`). */
  | { readonly type: "day_started"; readonly path: string; readonly day: number };

export interface MapViewer {
  readonly band: AgeBand;
  /**
   * The Jardim beside the Árvore. Always true for an adult profile (F-05). For a minor, true only when faith is on
   * for that profile (RN-130, A-6 of Revisão 3.1); otherwise there is no Jardim and no empty place for it.
   */
  readonly garden: boolean;
}

/** No `locked`: the type itself forbids a closed Stop (I38). */
export type NodeState = "new" | "in_progress" | "done";

export interface MapStop {
  readonly day: number;
  readonly state: NodeState;
  /** RN-26: at most one Stop in the whole Mapa. */
  readonly suggested: boolean;
  readonly boss: boolean;
  /** Revealed only when the Stop is done (RF-43). */
  readonly discovery: string | null;
}

export interface MapTreasure {
  readonly id: string;
  /** Kept when the Guardião's Day is done, with any number of errors or only "Não sei" (RN-116, I40). */
  readonly kept: boolean;
}

export interface MapSegmentState {
  readonly id: string;
  readonly stops: readonly MapStop[];
  /** Announced before (RN-116), kept on completion. */
  readonly treasure: MapTreasure | null;
}

export interface MapRegion {
  readonly path: string;
  readonly segments: readonly MapSegmentState[];
}

export type NotebookPage =
  | { readonly kind: "discovery"; readonly id: string; readonly path: string; readonly day: number }
  | { readonly kind: "treasure"; readonly id: string; readonly path: string };

export interface MapState {
  /** The Árvore is always at the center (RF-42); the Jardim beside it for an adult (FJ-21). */
  readonly garden: boolean;
  readonly regions: readonly MapRegion[];
  /** Caderno de descobertas (RN-118): only pages found, in the order the facts happened. No count, no gap (I41). */
  readonly notebook: readonly NotebookPage[];
}

export interface MapSuggestion {
  readonly path: string;
  readonly day: number;
}

const RANK: Readonly<Record<NodeState, number>> = { new: 0, in_progress: 1, done: 2 };

const key = (path: string, day: number) => `${path}:${day}`;

function segmentsOf(path: MapCatalogPath): readonly MapSegment[] {
  if (path.segments.length > 0) return path.segments;
  return path.dayCount > 0 ? [{ id: `${path.code}:all`, days: [1, path.dayCount], bossDay: null, treasure: null }] : [];
}

/**
 * RN-110: a profile sees the Trilhas whose `audience` contains its band. `suggestion` is the Stop RN-26 suggests,
 * computed by @evolum/learning (`suggestNextDay`) for the active Trilha; it marks a Stop only while that Stop is not done.
 */
export function projectMap(catalog: MapCatalog, facts: Iterable<MapFact>, viewer: MapViewer, suggestion: MapSuggestion | null = null): MapState {
  const visible = catalog.paths.filter((path) => path.audience.includes(viewer.band));
  const visibleCodes = new Set(visible.map((path) => path.code));
  const states = new Map<string, NodeState>();
  const order: { path: string; day: number }[] = [];

  for (const fact of facts) {
    if (!visibleCodes.has(fact.path)) continue;
    const id = key(fact.path, fact.day);
    const next: NodeState = fact.type === "day_done" ? "done" : "in_progress";
    const current = states.get(id) ?? "new";
    if (RANK[next] > RANK[current]) states.set(id, next);
    if (next === "done" && current !== "done") order.push({ path: fact.path, day: fact.day });
  }

  const stateOf = (path: string, day: number): NodeState => states.get(key(path, day)) ?? "new";
  const suggested =
    suggestion && visibleCodes.has(suggestion.path) && stateOf(suggestion.path, suggestion.day) !== "done" ? key(suggestion.path, suggestion.day) : null;

  const regions = visible.map((path) => ({
    path: path.code,
    segments: segmentsOf(path).map((segment) => {
      const stops: MapStop[] = [];
      for (let day = segment.days[0]; day <= segment.days[1]; day += 1) {
        const state = stateOf(path.code, day);
        stops.push({
          day,
          state,
          suggested: suggested === key(path.code, day),
          boss: segment.bossDay === day,
          discovery: state === "done" ? (path.discoveries[day] ?? null) : null,
        });
      }
      const treasure =
        segment.bossDay !== null && segment.treasure !== null ? { id: segment.treasure, kept: stateOf(path.code, segment.bossDay) === "done" } : null;
      return { id: segment.id, stops, treasure };
    }),
  }));

  const notebook: NotebookPage[] = [];
  const byCode = new Map(visible.map((path) => [path.code, path]));
  for (const { path: code, day } of order) {
    const path = byCode.get(code);
    if (!path) continue;
    const discovery = path.discoveries[day];
    if (discovery) notebook.push({ kind: "discovery", id: discovery, path: code, day });
    const segment = segmentsOf(path).find((s) => s.bossDay === day && s.treasure !== null);
    if (segment?.treasure) notebook.push({ kind: "treasure", id: segment.treasure, path: code });
  }

  return { garden: viewer.garden, regions, notebook };
}

/** I38 with I5: `later` keeps every done Stop and every kept Treasure of `earlier`, and every notebook page. */
export function mapContains(later: MapState, earlier: MapState): boolean {
  const done = (state: MapState) =>
    new Set(state.regions.flatMap((r) => r.segments.flatMap((s) => s.stops.filter((stop) => stop.state === "done").map((stop) => key(r.path, stop.day)))));
  const kept = (state: MapState) =>
    new Set(state.regions.flatMap((r) => r.segments.flatMap((s) => (s.treasure?.kept ? [`${r.path}:${s.treasure.id}`] : []))));
  const pages = (state: MapState) => new Set(state.notebook.map((page) => `${page.kind}:${page.path}:${page.id}`));
  const includes = (big: Set<string>, small: Set<string>) => [...small].every((value) => big.has(value));
  return includes(done(later), done(earlier)) && includes(kept(later), kept(earlier)) && includes(pages(later), pages(earlier));
}
