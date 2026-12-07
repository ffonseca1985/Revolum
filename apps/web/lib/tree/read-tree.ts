import { projectTree, type TreeState } from "@evolum/economy/domain";
import { learnerOverview } from "../local/day-states";
import { readFaithSeen } from "../local/faith-seen";
import { readMissionHistory, readProgress } from "../local/profile-db";
import { loadAllPublishedDays } from "../packs/pack-client";
import { treeFacts } from "./facts";

/**
 * Reads the device facts of one profile and projects its Árvore. Read-only: it never writes to IndexedDB, and it
 * sends nothing (I11). Uses only what lib/local exports, so the store layout stays owned there. The Árvore is one per
 * profile: it reads the Days done of every Trilha, by their keys "{path}:{n}" (RN-112, A-5 of Revisão 3.1).
 */
export interface TreeView {
  readonly tree: TreeState;
  /** Competency code → label, for the accessible list. */
  readonly labels: Readonly<Record<string, string>>;
}

/** The Árvore of a Visitor with no profile yet: water only (RN-13). */
export const NEW_TREE: TreeState = { water: true, roots: [], branches: [], leaves: [], garden: [] };

export async function readTree(profileId: string): Promise<TreeView> {
  const [overview, progress, history, seen] = await Promise.all([
    loadAllPublishedDays().then((published) => learnerOverview(profileId, published)),
    readProgress(profileId),
    readMissionHistory(profileId),
    readFaithSeen(profileId),
  ]);
  const donePacks = overview.days.flatMap((day) => (day.state === "done" && day.pack ? [day.pack] : []));
  const facts = treeFacts({
    donePacks,
    missionStatus: Object.fromEntries(Object.entries(progress.missions).map(([code, mission]) => [code, mission.status])),
    missionHistory: history,
    mastered: Object.values(progress.competencies)
      .filter((c) => c.mastered)
      .map(({ code, reviewable }) => ({ code, reviewable })),
    faithSeen: seen,
  });
  // Perfil de menor arrives with J8; until then every profile is adult.
  return { tree: projectTree(facts, "adult"), labels: progress.labels };
}
