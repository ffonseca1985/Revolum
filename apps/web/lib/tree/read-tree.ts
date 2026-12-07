import { projectTree, type MissionMark, type TreeState } from "@evolum/economy/domain";
import { learnerOverview } from "../local/day-states";
import { request } from "../local/idb";
import { openProfileDb, PROFILE_STORES, readProgress, type QueuedEvent } from "../local/profile-db";
import { loadPublishedDays } from "../packs/pack-client";
import { treeFacts } from "./facts";

/**
 * Reads the device facts of one profile and projects its Árvore. Read-only: it never writes to IndexedDB, and it
 * sends nothing (I11). Uses only what lib/local exports, so the store layout stays owned there.
 */
export interface TreeView {
  readonly tree: TreeState;
  /** Competency code → label, for the accessible list. */
  readonly labels: Readonly<Record<string, string>>;
}

async function missionHistory(profileId: string): Promise<{ missionCode: string; status: MissionMark }[]> {
  const db = await openProfileDb(profileId);
  const events = (await request(db.transaction(PROFILE_STORES.syncQueue).objectStore(PROFILE_STORES.syncQueue).getAll())) as QueuedEvent[];
  return events.flatMap((event) => (event.type === "mission_status" ? [{ missionCode: event.payload.mission_code, status: event.payload.status }] : []));
}

async function faithSeen(profileId: string): Promise<string[]> {
  const db = await openProfileDb(profileId);
  const keys = await request(db.transaction(PROFILE_STORES.faithSeen).objectStore(PROFILE_STORES.faithSeen).getAllKeys());
  return keys.map(String);
}

export async function readTree(profileId: string): Promise<TreeView> {
  const [overview, progress, history, seen] = await Promise.all([
    loadPublishedDays().then((published) => learnerOverview(profileId, published)),
    readProgress(profileId),
    missionHistory(profileId),
    faithSeen(profileId),
  ]);
  const donePacks = overview.days.flatMap((day) => (day.state === "done" && day.pack ? [day.pack] : []));
  const facts = treeFacts({
    donePacks,
    missionStatus: Object.fromEntries(Object.entries(progress.missions).map(([code, mission]) => [code, mission.status])),
    missionHistory: history,
    mastered: Object.values(progress.competencies).filter((c) => c.mastered).map(({ code, reviewable }) => ({ code, reviewable })),
    faithSeen: seen,
  });
  // Perfil de menor arrives with J8; until then every profile is adult.
  return { tree: projectTree(facts, "adult"), labels: progress.labels };
}
