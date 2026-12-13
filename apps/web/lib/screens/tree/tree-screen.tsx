"use client";

import type { TreeState } from "@evolum/economy/domain";
import { useEffect, useMemo, useState } from "react";
import { useActiveProfile } from "../../local/use-active-profile";
import { NEW_TREE, readTree } from "../../tree/read-tree";
import { treeParts } from "./tree-drawing";
import { TreeReal, treeGrowth } from "../world/art/tree-real";
import { SefirotCard, SefirotSpots } from "./sefirot-near";
import { TreeIsland } from "./tree-island";
import type { Sefira } from "../world/art/sefirot";
import "../world/art/art.css";
import { treeLines } from "./tree-text";

/**
 * Parts seen in this session, by profile. Memory only, never stored (I38): the first view of a session shows the tree
 * as it is, with no growth; a later view grows, once, only what is new since then.
 */
const seen = new Map<string, ReadonlySet<string>>();

/** Parts of `tree` not seen before in this session; none on the first view. */
export function freshParts(key: string, tree: TreeState): ReadonlySet<string> {
  const parts = treeParts(tree);
  const before = seen.get(key);
  seen.set(key, new Set(parts));
  return new Set(before ? parts.filter((part) => !before.has(part)) : []);
}

/** Minha Árvore (RF-16), at night on its own small planet: the drawing and its accessible list, both from the same projection. */
export function TreeScreen() {
  const active = useActiveProfile();
  const profileId = active.status === "ready" ? (active.profile?.profile_id ?? null) : undefined;
  const [view, setView] = useState<{ tree: TreeState; labels: Readonly<Record<string, string>>; fresh: ReadonlySet<string> } | null>(null);

  useEffect(() => {
    if (profileId === undefined) return;
    let alive = true;
    // A Visitor without a profile yet still has water (RN-13).
    void (profileId ? readTree(profileId) : Promise.resolve({ tree: NEW_TREE, labels: {} })).then(
      (value) => alive && setView({ ...value, fresh: freshParts(profileId ?? "", value.tree) }),
    );
    return () => {
      alive = false;
    };
  }, [profileId]);

  const tree = view?.tree ?? NEW_TREE;
  const growth = useMemo(() => treeGrowth(tree), [tree]);
  const [near, setNear] = useState<Sefira | null>(null);
  return (
    <section className="tree-world__stage" aria-labelledby="tree-stage-title">
      <h2 id="tree-stage-title" className="sr-only">
        Sua árvore
      </h2>
      <div className="tree-world__tree">
        <div className="sefirot-near__frame">
          <TreeReal growth={growth} sefirot="named" {...(view?.fresh ? { fresh: view.fresh } : {})} />
          <SefirotSpots near={near} onNear={setNear} />
        </div>
        <TreeIsland />
      </div>
      <ul className="tree-world__parts" aria-label="O que tem na sua árvore">
        {treeLines(tree, view?.labels ?? {}).map((line) => (
          <li key={line.part} data-part={line.part} className="world-card tree-world__part">
            <span className={`world-kicker tree-world__kicker--${line.part}`}>{line.title}</span>
            <span className="tree-world__text">{line.text}</span>
          </li>
        ))}
        <SefirotCard near={near} />
      </ul>
    </section>
  );
}
