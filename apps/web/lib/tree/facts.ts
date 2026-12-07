import type { LessonPack } from "@evolum/content/domain";
import type { MissionMark, TreeFact } from "@evolum/economy/domain";

/**
 * Maps what the device already recorded to the facts of the Árvore projection (RN-12 to RN-16). Pure: it only
 * reshapes data. The projection itself lives in @evolum/economy/domain (§9.1 rule 11) and is never stored: the tree
 * is always derived from the facts (verification o, J5).
 */

export interface TreeSources {
  /** Packs of the Days the person finished (lesson or rest). */
  readonly donePacks: readonly LessonPack[];
  /** Current status of each mission (progress_cache). */
  readonly missionStatus: Readonly<Record<string, MissionMark | null>>;
  /** Every Fiz or Tentei ever kept on the device (`readMissionHistory`). Keeps a root after a later "Não deu". */
  readonly missionHistory: readonly { readonly missionCode: string; readonly status: MissionMark }[];
  /** Competencies that reached mastery (RN-20), with what the leaf needs. */
  readonly mastered: readonly { readonly code: string; readonly reviewable: boolean }[];
  /** Ids of faith blocks ever opened (`readFaithSeen`). */
  readonly faithSeen: readonly string[];
}

export function treeFacts(sources: TreeSources): TreeFact[] {
  const facts: TreeFact[] = [];
  const competencyContext = new Map<string, { axis: string; regime: LessonPack["regime"]; confessional: boolean }>();
  for (const pack of sources.donePacks) {
    for (const competency of pack.competencies) {
      competencyContext.set(competency.code, { axis: competency.axis, regime: pack.regime, confessional: pack.confessional });
    }
    // A Day of pause has no regime and grows nothing (RN-27).
    if (pack.kind !== "lesson") continue;
    facts.push({
      type: "lesson_completed",
      axes: pack.axes,
      regime: pack.regime,
      confessional: pack.confessional,
      competencies: pack.competencies.map(({ code, axis }) => ({ code, axis })),
    });
  }
  for (const event of sources.missionHistory) facts.push({ type: "mission_marked", missionCode: event.missionCode, status: event.status });
  for (const [missionCode, status] of Object.entries(sources.missionStatus)) {
    if (status) facts.push({ type: "mission_marked", missionCode, status });
  }
  for (const competency of sources.mastered) {
    const context = competencyContext.get(competency.code);
    // Without the Day that taught it, the axis and regime are unknown: no leaf rather than a guessed one.
    if (!context) continue;
    facts.push({ type: "competency_mastered", code: competency.code, reviewable: competency.reviewable, ...context });
  }
  for (const blockId of sources.faithSeen) facts.push({ type: "faith_seen", blockId });
  return facts;
}
