import { isBlocked, type Block, type World } from "./ethics.ts";

/**
 * Topics the person marked, by id, from a closed list. Nothing is inferred: faith, health, emotion, politics, income
 * and app usage never enter here.
 */
export interface MarkedTopics {
  readonly teach: readonly string[];
  readonly learn: readonly string[];
}

export interface AffinityProfile {
  readonly world: World;
  readonly topics: MarkedTopics;
}

/** Why the world is recommended. Shown to the person; there is no score. */
export interface Recommendation {
  readonly worldId: string;
  /** They teach what I want to learn. */
  readonly canLearn: readonly string[];
  /** I teach what they want to learn. */
  readonly canTeach: readonly string[];
  /** Both teach it, or both want to learn it. */
  readonly inCommon: readonly string[];
}

function shared(a: readonly string[], b: readonly string[]): readonly string[] {
  const other = new Set(b);
  return [...new Set(a)].filter((topic) => other.has(topic)).sort();
}

/**
 * Both sides must have turned recommendation on. Learning from someone different comes before teaching, and teaching
 * before being alike. Ties fall back to the world id, so the same input always gives the same result.
 */
export function recommendWorlds(
  me: AffinityProfile,
  candidates: readonly AffinityProfile[],
  blocks: readonly Block[],
): readonly Recommendation[] {
  if (!me.world.rules.recommendable) return [];
  return candidates
    .filter(
      ({ world }) =>
        world.ownerId !== me.world.ownerId &&
        world.rules.open &&
        world.rules.recommendable &&
        !isBlocked(me.world.ownerId, world.ownerId, blocks),
    )
    .map(({ world, topics }) => ({
      worldId: world.id,
      canLearn: shared(me.topics.learn, topics.teach),
      canTeach: shared(me.topics.teach, topics.learn),
      inCommon: [
        ...new Set([...shared(me.topics.teach, topics.teach), ...shared(me.topics.learn, topics.learn)]),
      ].sort(),
    }))
    .filter(({ canLearn, canTeach, inCommon }) => canLearn.length + canTeach.length + inCommon.length > 0)
    .sort(
      (a, b) =>
        b.canLearn.length - a.canLearn.length ||
        b.canTeach.length - a.canTeach.length ||
        b.inCommon.length - a.inCommon.length ||
        (a.worldId < b.worldId ? -1 : 1),
    );
}
