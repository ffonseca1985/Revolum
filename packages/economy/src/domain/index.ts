/** Pure domain of @evolum/economy: no I/O, no framework, no database, no other domain. */
export const BOUNDED_CONTEXT = "economy";

// XP is frozen (I48, RN-135, docs/adr/xp-congelado.md): rewards.ts stays in this folder with its tests, but it is
// not exported here. Only files under packages/economy/src import it, by relative path.

export {
  projectTree,
  treeContains,
  type MissionMark,
  type ProfileKind,
  type TreeBranch,
  type TreeFact,
  type TreeRegime,
  type TreeState,
} from "./tree.ts";

export {
  mapContains,
  projectMap,
  type AgeBand,
  type MapCatalog,
  type MapCatalogPath,
  type MapFact,
  type MapRegion,
  type MapSegment,
  type MapSegmentState,
  type MapState,
  type MapStop,
  type MapSuggestion,
  type MapTreasure,
  type MapViewer,
  type NodeState,
  type NotebookPage,
} from "./map.ts";
