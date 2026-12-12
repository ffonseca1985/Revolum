"use client";

import type { ReactNode } from "react";
import { PlanetBackdrop } from "../planet/planet-backdrop";
import { SkyReal } from "../world/art/sky-real";
import { TreeReal } from "../world/art/tree-real";
import { useWorldScreen } from "../world/world";
import "../world/art/art.css";
import "../world/world.css";
import "./entry-world.css";

/** A porta (proposta de 12/12/2026, T1): the first screen is already the world, with Casa and its Árvore in view. */
export function EntryWorld({ children }: { children: ReactNode }) {
  useWorldScreen();
  return (
    <div className="world entry-world">
      <div className="world__sky" aria-hidden="true">
        <SkyReal horizon={0.6} />
      </div>
      <div className="world__backdrop" aria-hidden="true">
        <PlanetBackdrop />
        <span className="entry-world__tree">
          <TreeReal />
        </span>
      </div>
      <div className="world__content entry-world__content">{children}</div>
    </div>
  );
}
