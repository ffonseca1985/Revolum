import { projectMap, type MapState } from "@evolum/economy/domain";
import { suggestNextDay } from "@evolum/learning/domain";
import { readDayDoneRecords, readProgress, readResumeKeys } from "../local/profile-db";
import { loadAllPublishedDays, loadManifest, loadPack } from "../packs/pack-client";
import { parseDayKey } from "../path/days";
import type { MapLabels } from "../screens/map/labels";
import { ADULT_VIEWER, mapCatalog, mapFacts, mapLabels, type DoneDay, type MapDayPack } from "./facts";

/**
 * Reads the device facts of one profile and projects its Mapa. Read-only: it never writes to IndexedDB, and it sends
 * nothing (I11). Uses only what lib/local exports, like lib/tree/read-tree.ts. Nothing of the Mapa is stored (RN-114).
 */
export interface MapView {
  readonly map: MapState;
  readonly labels: MapLabels;
}

/**
 * Treasure file of the content half of J6 (`TreasurePack`, served at /packs/{hash}.json): only the fields read here.
 * Typed locally until that half is integrated.
 */
interface TreasureFile {
  readonly kind?: unknown;
  readonly id?: unknown;
  readonly name?: unknown;
}

/**
 * Treasure id → fixed name (I40), from `manifest.treasures` (id → content hash). A Treasure a Trecho names but the
 * manifest does not list yet (not published), or a file without a name, keeps its id on screen.
 */
async function treasureNames(treasures: Readonly<Record<string, string>> | undefined): Promise<Record<string, string>> {
  const entries = await Promise.all(
    Object.entries(treasures ?? {}).map(async ([id, hash]) => {
      const file = (await loadPack(hash).catch(() => null)) as TreasureFile | null;
      return file?.kind === "treasure" && typeof file.name === "string" ? [[id, file.name] as const] : [];
    }),
  );
  return Object.fromEntries(entries.flat());
}

async function doneDays(profileId: string): Promise<DoneDay[]> {
  const [progress, rest] = await Promise.all([readProgress(profileId), readDayDoneRecords(profileId)]);
  const lessons = Object.entries(progress.lessons).flatMap(([dayKey, lesson]) => {
    const parsed = parseDayKey(dayKey);
    return parsed ? [{ ...parsed, doneAt: lesson.done_at ?? null, via: "lesson" as const }] : [];
  });
  return [...lessons, ...rest.map((record) => ({ path: record.path, day: record.day_number, doneAt: record.done_at ?? null, via: "rest" as const }))];
}

/** The Mapa of one profile (null: a Visitor with no profile yet, who has done nothing). */
export async function readMap(profileId: string | null, activePath: string): Promise<MapView> {
  const [manifest, published, done, resumed] = await Promise.all([
    loadManifest(),
    loadAllPublishedDays(),
    profileId ? doneDays(profileId) : Promise.resolve([]),
    profileId ? readResumeKeys(profileId) : Promise.resolve([]),
  ]);
  const packs: MapDayPack[] = published;
  const catalog = mapCatalog(manifest, packs);
  const facts = mapFacts({
    catalog,
    done,
    started: resumed.flatMap((value) => parseDayKey(value) ?? []),
    lessonDays: new Set(packs.flatMap(({ path, dayNumber, pack }) => (pack?.kind === "lesson" ? [`${path}:${dayNumber}`] : []))),
  });
  // RN-26 for the Trilha ativa, by @evolum/learning (never reimplemented here, §8.5 rule 11).
  const activeDays = packs.filter((day) => day.path === activePath);
  const doneInActive = new Set(facts.flatMap((fact) => (fact.type === "day_done" && fact.path === activePath ? [fact.day] : [])));
  const suggested = suggestNextDay(
    activeDays.map(({ dayNumber, pack }) => ({ dayNumber, contentWarning: pack?.lesson?.content_warning ?? false })),
    doneInActive,
  );
  const map = projectMap(catalog, facts, ADULT_VIEWER, suggested === null ? null : { path: activePath, day: suggested });
  return { map, labels: mapLabels(manifest, packs, await treasureNames(manifest?.treasures)) };
}
