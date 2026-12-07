"use client";

import type { MapState, TreeState } from "@evolum/economy/domain";
import { Button } from "@evolum/ui/button";
import { Card } from "@evolum/ui/card";
import { useRef } from "react";
import { TreeDrawing } from "../tree/tree-drawing";
import type { MapLabels } from "./labels";
import { MapList } from "./map-list";
import { MapRegionDrawing } from "./map-region";
import "./map.css";

/** Symbols of a Trilha (manifest `symbol`). Unknown names get a plain mark: the name and color still say which it is. */
const SYMBOLS: Readonly<Record<string, string>> = {
  sprout: "M12 21v-8M12 13c0-4 3-7 7-7 0 4-3 7-7 7zM12 15c0-3-2-6-6-6 0 3 2 6 6 6z",
};

export interface MapScreenProps {
  readonly map: MapState;
  readonly tree: TreeState;
  readonly labels: MapLabels;
  /** Modo calmo of the profile (RF-28): the screen starts with no animation and no glow (RNF-18 item 9). */
  readonly calm: boolean;
  readonly onOpenStop: (path: string, day: number) => void;
}

const reducedMotion = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The Mapa (RF-42): the Árvore at the center with the Jardim beside it (FJ-21), and one Região per Trilha around it.
 * Everything comes by props, from the same reading that serves /tree (IJ-10); this folder never imports lib/local
 * (§8.5 rule 13). Nothing here is stored (I38). The Jardim is drawn from `TreeState.garden`: the same Jardim as the
 * Árvore's, with no number and no goal, and it does not light up with the Paradas (I7, I44).
 */
export function MapScreen({ map, tree, labels, calm, onOpenStop }: MapScreenProps) {
  const center = useRef<HTMLDivElement>(null);
  const garden = map.garden && tree.garden !== null;
  const centerTree: TreeState = garden ? tree : { ...tree, garden: null };

  // RF-42 CA7: from any Região, one tap back to the Árvore and the Jardim.
  const backToCenter = () => {
    center.current?.scrollIntoView({ behavior: calm || reducedMotion() ? "auto" : "smooth", block: "start" });
    center.current?.focus({ preventScroll: true });
  };

  return (
    // RNF-18 item 2 and IJ-11: movement only inside the content container; the help button is outside it.
    <div className={calm ? "flex flex-col gap-6" : "map-enter flex flex-col gap-6"} data-testid="map">
      <div ref={center} tabIndex={-1} className="scroll-mt-24 outline-none">
        <Card title="Centro do Mapa" headingLevel={2}>
          <div data-testid="map-center">
            <TreeDrawing tree={centerTree} />
          </div>
          <p className="text-lg">{garden ? "Sua Árvore e, junto dela, o Jardim." : "Sua Árvore."}</p>
        </Card>
      </div>

      {map.regions.map((region) => {
        const path = labels.paths[region.path];
        const color = path?.color || "#1f5f3f";
        return (
          <section key={region.path} className="flex flex-col gap-3 rounded-2xl border-l-8 bg-surface p-4" style={{ borderColor: color }} data-part="region">
            <h2 className="flex items-center gap-3 text-2xl font-semibold">
              <svg viewBox="0 0 24 24" className="size-8 shrink-0" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {SYMBOLS[path?.symbol ?? ""] ? <path d={SYMBOLS[path?.symbol ?? ""]} /> : <circle cx="12" cy="12" r="8" />}
              </svg>
              {path?.title || "Região"}
            </h2>
            <MapRegionDrawing region={region} path={path} labels={labels} calm={calm} onOpenStop={onOpenStop} />
            <div className="sticky bottom-24">
              <Button variant="secondary" fullWidth onClick={backToCenter}>
                Voltar ao centro
              </Button>
            </div>
          </section>
        );
      })}

      <Card title="Lista do Mapa" headingLevel={2}>
        <MapList map={map} garden={garden} labels={labels} onOpenStop={onOpenStop} />
      </Card>
    </div>
  );
}
