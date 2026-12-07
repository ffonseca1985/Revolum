/**
 * Projection of the Árvore (RN-12 to RN-18, RN-130). Pure: the device and, later, the server (E10) run this same code
 * (§8.8). It reads facts already recorded and never the XP ledger, which is frozen (I48).
 *
 * The projection is a union of sets, so it never regresses (I5, RN-17), does not depend on the order of the facts or
 * on the dates between them (I46), and draws nothing from chance (I3).
 */

/** Regimes of content (§1). Only `techne` and `ethos` grow branches and leaves: faith is never progress (I7). */
export type TreeRegime = "techne" | "ethos" | "estudo_fe" | "pratica_fe";

export type MissionMark = "fiz" | "tentei" | "nao_deu";

/** "minor" is the Perfil de menor of the Modo família (J8). The type exists now so the rule is tested in J5. */
export type ProfileKind = "adult" | "minor";

export type TreeFact =
  /** A lesson done (RN-02), with its axes (RN-14). */
  | {
      readonly type: "lesson_completed";
      readonly axes: readonly string[];
      readonly regime: TreeRegime | null;
      readonly confessional: boolean;
      /** Competencies of the lesson's knowledge items. */
      readonly competencies: readonly { readonly code: string; readonly axis: string }[];
    }
  /** Every Fiz, Tentei or Não deu ever marked, in any order (RN-12). */
  | { readonly type: "mission_marked"; readonly missionCode: string; readonly status: MissionMark }
  /** A competency reached mastery (RN-20). Only reviewable ones count (RN-29). */
  | {
      readonly type: "competency_mastered";
      readonly code: string;
      readonly axis: string;
      readonly reviewable: boolean;
      readonly regime: TreeRegime | null;
      readonly confessional: boolean;
    }
  /** A Story or faith Practice opened at least once (RN-16). Never counted. */
  | { readonly type: "faith_seen"; readonly blockId: string };

export interface TreeBranch {
  readonly axis: string;
  /** Competencies practiced on this axis, sorted. A non-reviewable one shows as "praticada", with no leaf place (RF-16 CA5). */
  readonly practiced: readonly string[];
  /** Competencies of this axis with a leaf, sorted. */
  readonly leaves: readonly string[];
}

export interface TreeState {
  /** RN-13: there from the first use, before any action, and it never changes. */
  readonly water: true;
  /** RN-12: one per mission with a Fiz or Tentei ever marked. Sorted. Always empty for a minor (RN-130). */
  readonly roots: readonly string[];
  /** RN-14, sorted by axis. */
  readonly branches: readonly TreeBranch[];
  /** RN-15: all leaves, sorted. */
  readonly leaves: readonly string[];
  /** RN-16: ids of faith blocks ever opened, sorted. Null for a minor: the Jardim is not drawn (RN-130). */
  readonly garden: readonly string[] | null;
}

const GROWS: ReadonlySet<TreeRegime> = new Set(["techne", "ethos"]);

/** I7 gate: only non-confessional techne and ethos content grows the tree. */
function growsTree(fact: { readonly regime: TreeRegime | null; readonly confessional: boolean }): boolean {
  return fact.regime !== null && GROWS.has(fact.regime) && !fact.confessional;
}

const sorted = (values: Iterable<string>) => [...values].sort();

export function projectTree(facts: Iterable<TreeFact>, profileKind: ProfileKind = "adult"): TreeState {
  const roots = new Set<string>();
  const branches = new Map<string, { practiced: Set<string>; leaves: Set<string> }>();
  const garden = new Set<string>();
  const branch = (axis: string) => {
    let entry = branches.get(axis);
    if (!entry) {
      entry = { practiced: new Set(), leaves: new Set() };
      branches.set(axis, entry);
    }
    return entry;
  };

  for (const fact of facts) {
    switch (fact.type) {
      case "lesson_completed":
        if (!growsTree(fact)) break;
        for (const axis of fact.axes) branch(axis);
        for (const competency of fact.competencies) branch(competency.axis).practiced.add(competency.code);
        break;
      case "mission_marked":
        // "Tentei" counts as "Fiz"; a later "Não deu" never removes the root (RN-12).
        if (fact.status !== "nao_deu") roots.add(fact.missionCode);
        break;
      case "competency_mastered":
        if (!fact.reviewable || !growsTree(fact)) break;
        branch(fact.axis).leaves.add(fact.code);
        branch(fact.axis).practiced.add(fact.code);
        break;
      case "faith_seen":
        garden.add(fact.blockId);
        break;
    }
  }

  const minor = profileKind === "minor";
  const branchList = sorted(branches.keys()).map((axis) => {
    const entry = branches.get(axis)!;
    return { axis, practiced: sorted(entry.practiced), leaves: sorted(entry.leaves) };
  });
  return {
    water: true,
    roots: minor ? [] : sorted(roots),
    branches: branchList,
    leaves: sorted(branchList.flatMap((b) => b.leaves)),
    garden: minor ? null : sorted(garden),
  };
}

/** RN-17: `later` keeps everything `earlier` had. Used by the property test and available to callers. */
export function treeContains(later: TreeState, earlier: TreeState): boolean {
  const has = (big: readonly string[], small: readonly string[]) => small.every((value) => big.includes(value));
  const gardenOk = earlier.garden === null || (later.garden !== null && has(later.garden, earlier.garden));
  return (
    has(later.roots, earlier.roots) &&
    has(later.leaves, earlier.leaves) &&
    gardenOk &&
    earlier.branches.every((old) => {
      const now = later.branches.find((b) => b.axis === old.axis);
      return now !== undefined && has(now.practiced, old.practiced) && has(now.leaves, old.leaves);
    })
  );
}
