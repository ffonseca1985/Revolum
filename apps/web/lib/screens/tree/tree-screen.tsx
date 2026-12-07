"use client";

import type { TreeState } from "@evolum/economy/domain";
import { Card } from "@evolum/ui/card";
import { useEffect, useState } from "react";
import { useActiveProfile } from "../../local/use-active-profile";
import { readTree } from "../../tree/read-tree";
import { TreeDrawing } from "./tree-drawing";
import { treeLines } from "./tree-text";

const NEW_TREE: TreeState = { water: true, roots: [], branches: [], leaves: [], garden: [] };

/** Minha Árvore (RF-16): the drawing and its accessible list, both from the same projection. */
export function TreeScreen() {
  const active = useActiveProfile();
  const profileId = active.status === "ready" ? (active.profile?.profile_id ?? null) : undefined;
  const [view, setView] = useState<{ tree: TreeState; labels: Readonly<Record<string, string>> } | null>(null);

  useEffect(() => {
    if (profileId === undefined) return;
    let alive = true;
    // A Visitor without a profile yet still has water (RN-13).
    void (profileId ? readTree(profileId) : Promise.resolve({ tree: NEW_TREE, labels: {} })).then((value) => alive && setView(value));
    return () => {
      alive = false;
    };
  }, [profileId]);

  const tree = view?.tree ?? NEW_TREE;
  return (
    <Card title="Sua árvore">
      <TreeDrawing tree={tree} />
      <ul className="flex flex-col gap-2" aria-label="O que tem na sua árvore">
        {treeLines(tree, view?.labels ?? {}).map((line) => (
          <li key={line.part} data-part={line.part} className="text-lg">
            <span className="font-semibold">{line.title}: </span>
            {line.text}
          </li>
        ))}
      </ul>
    </Card>
  );
}
