import type { LessonPack, PackManifest } from "@evolum/content/domain";
import type { MapCatalog, MapFact, MapViewer } from "@evolum/economy/domain";
import type { MapLabels, MapPathLabel } from "../screens/map/labels";

/**
 * Maps what the device already recorded to the facts of the Mapa projection (RN-114, "Quem monta os fatos"). Pure:
 * it only reshapes data. The projection lives in @evolum/economy/domain (§8.5 rule 11) and nothing of the Mapa is
 * stored (I38): the Mapa is always derived from the same facts the Árvore reads.
 */

/**
 * The Discovery the content half of J6 adds to the pack (RN-117), same shape as `LessonPack.discovery` there. Read
 * defensively: a pack built before it has none. Typed here, not in @evolum/content, until that half is integrated.
 */
type DayPack = LessonPack & { readonly discovery?: { readonly id: string; readonly caption: string; readonly art: string | null } | null };

export interface MapDayPack {
  readonly path: string;
  readonly dayNumber: number;
  readonly pack: DayPack | null;
}

/** A Day done on the device: a lesson done by RN-02 (`progress_cache.lessons`) or a Day of pause by RN-27 (`days_done`). */
export interface DoneDay {
  readonly path: string;
  readonly day: number;
  /** Instant it was done (IJ-19); null on records from before J3. */
  readonly doneAt: string | null;
  readonly via: "lesson" | "rest";
}

export interface MapSources {
  readonly catalog: MapCatalog;
  readonly done: readonly DoneDay[];
  /** Days with a resume point (`lesson_resume`). */
  readonly started: readonly { readonly path: string; readonly day: number }[];
  /** Keys "{path}:{n}" of the Days whose pack is a lesson (`kind: lesson`). */
  readonly lessonDays: ReadonlySet<string>;
}

/** Perfil de menor arrives with J8; until then every profile is adult, with the Jardim beside the Árvore (F-05). */
export const ADULT_VIEWER: MapViewer = { band: "adult", garden: true };

const key = (path: string, day: number) => `${path}:${day}`;

const discoveryId = (pack: DayPack | null): string | null => (typeof pack?.discovery?.id === "string" ? pack.discovery.id : null);

/** `MapCatalog` from the manifest v2, in its order (the catalog order of RF-42 CA6), with the Discoveries of the packs. */
export function mapCatalog(manifest: PackManifest | null, packs: readonly MapDayPack[]): MapCatalog {
  if (!manifest) return { paths: [] };
  return {
    paths: Object.entries(manifest.paths).map(([code, path]) => ({
      code,
      audience: path.audience,
      dayCount: path.day_count,
      segments: (path.segments ?? []).map((segment) => ({
        id: segment.id,
        days: segment.days,
        bossDay: segment.boss_day ?? null,
        treasure: segment.treasure ?? null,
      })),
      discoveries: Object.fromEntries(
        packs.flatMap((day) => {
          const id = day.path === code ? discoveryId(day.pack) : null;
          return id ? [[day.dayNumber, id]] : [];
        }),
      ),
    })),
  };
}

/** Words of the Mapa: Região, Trecho and Day titles, Treasure names and Discovery captions. */
export function mapLabels(manifest: PackManifest | null, packs: readonly MapDayPack[], treasureNames: Readonly<Record<string, string>>): MapLabels {
  if (!manifest) return { paths: {}, treasures: {}, discoveries: {} };
  const paths = Object.fromEntries(
    Object.entries(manifest.paths).map(([code, path]): [string, MapPathLabel] => [
      code,
      {
        title: path.title,
        symbol: path.symbol,
        color: path.color,
        segments: Object.fromEntries((path.segments ?? []).map((segment) => [segment.id, segment.title])),
        days: Object.fromEntries(
          packs.flatMap((day) => (day.path === code && day.pack ? [[day.dayNumber, { title: day.pack.title, warning: Boolean(day.pack.lesson?.content_warning) }]] : [])),
        ),
      },
    ]),
  );
  const discoveries = Object.fromEntries(
    packs.flatMap(({ pack }) => {
      const id = discoveryId(pack);
      const caption = pack?.discovery?.caption;
      return id && typeof caption === "string" ? [[id, caption]] : [];
    }),
  );
  return { paths, treasures: treasureNames, discoveries };
}

/**
 * The facts, with the four conditions of RN-114:
 * (1) only a lesson done (RN-02) or a Day of pause done (RN-27) is `day_done`;
 * (2) opening a faith block is never a fact here: the sources have no faith field;
 * (3) a rest chosen on a lesson Day never makes it done (so it never keeps a Treasure);
 * (4) Days done go in the order (`done_at`, catalog order, Day number), the deterministic tie-break of IJ-19. A null
 *     `done_at` (a record from before J3, which kept only the day) goes first: it is older than any instant kept since.
 */
export function mapFacts(sources: MapSources): MapFact[] {
  const catalogIndex = new Map(sources.catalog.paths.map((path, index) => [path.code, index]));
  const earliest = new Map<string, DoneDay>();
  for (const done of sources.done) {
    if (done.via === "rest" && sources.lessonDays.has(key(done.path, done.day))) continue;
    const id = key(done.path, done.day);
    const before = earliest.get(id);
    if (!before || compareDone(done, before, catalogIndex) < 0) earliest.set(id, done);
  }
  const ordered = [...earliest.values()].sort((a, b) => compareDone(a, b, catalogIndex));
  return [
    ...sources.started.map(({ path, day }): MapFact => ({ type: "day_started", path, day })),
    ...ordered.map(({ path, day }): MapFact => ({ type: "day_done", path, day })),
  ];
}

function compareDone(a: DoneDay, b: DoneDay, catalogIndex: ReadonlyMap<string, number>): number {
  if (a.doneAt !== b.doneAt) {
    if (a.doneAt === null) return -1;
    if (b.doneAt === null) return 1;
    return a.doneAt < b.doneAt ? -1 : 1;
  }
  const byCatalog = (catalogIndex.get(a.path) ?? Number.MAX_SAFE_INTEGER) - (catalogIndex.get(b.path) ?? Number.MAX_SAFE_INTEGER);
  return byCatalog !== 0 ? byCatalog : a.day - b.day;
}
