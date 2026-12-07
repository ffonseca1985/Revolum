"use client";

import type { MapState, TreeState } from "@evolum/economy/domain";
import { Button } from "@evolum/ui/button";
import { Card } from "@evolum/ui/card";
import { useRef, type MouseEvent } from "react";
import { TreeDrawing } from "../tree/tree-drawing";
import type { MapLabels } from "./labels";
import { MapIsland, MapTrechoDrawing } from "./map-drawing";
import { MapList } from "./map-list";
import "./map.css";

export interface MapScreenProps {
  readonly map: MapState;
  readonly tree: TreeState;
  readonly labels: MapLabels;
  /** Modo calmo of the profile (RF-28): the screen starts with no animation and no glow (RNF-18 item 9). */
  readonly calm: boolean;
  readonly onOpenStop: (path: string, day: number) => void;
}

const reducedMotion = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Stars of the sky, at fixed places (never drawn by chance, I3). The first eight twinkle. */
const STARS = Array.from({ length: 22 }, (_, i) => ({ x: (i * 73 + 17) % 340, y: (i * 41 + 9) % 150, r: 0.8 + (i % 3) * 0.35 }));

/** The sky behind the Árvore: three paper layers drifting slowly (A2 parallax, at most three layers, RNF-18 item 4). */
function Sky({ calm }: { calm: boolean }) {
  const drift = (name: string) => (calm ? "map-layer" : `map-layer ${name}`);
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <svg viewBox="0 0 340 200" preserveAspectRatio="xMidYMin slice" className={drift("map-drift-slow")}>
        <g fill="#cfe0ff">
          {STARS.map((star, i) => (
            <circle
              key={i}
              className={i < 8 && !calm ? "map-twinkle" : undefined}
              cx={star.x}
              cy={star.y}
              r={star.r}
              style={i < 8 ? { animationDelay: `-${i * 0.55}s` } : undefined}
            />
          ))}
        </g>
      </svg>
      <svg viewBox="0 0 340 200" preserveAspectRatio="none" className={drift("map-drift")}>
        <path d="M-40 150L20 118L60 136L112 104L160 132L210 98L262 128L312 106L400 140V200H-40z" fill="#3a54a6" opacity={0.45} />
      </svg>
      <svg viewBox="0 0 340 200" preserveAspectRatio="none" className={drift("map-drift-fast")}>
        <path d="M-40 176c100-24 150-10 210-22 70-14 130 2 230-10v56H-40z" fill="#93a8de" opacity={0.55} />
      </svg>
    </div>
  );
}

/**
 * The Mapa (RF-42) in the A2 direction: the Árvore on a paper card at the center of a night sky, with the Jardim
 * beside it (FJ-21), and one floating island per Trilha around it, each with its Trechos as lines of light.
 * Everything comes by props, from the same reading that serves /tree (IJ-10); this folder never imports lib/local
 * (§8.5 rule 13). Nothing here is stored (I38). The Jardim is drawn from `TreeState.garden`: the same Jardim as the
 * Árvore's, with no number and no goal, and it does not light up with the Paradas (I7, I44).
 */
export function MapScreen({ map, tree, labels, calm, onOpenStop }: MapScreenProps) {
  const center = useRef<HTMLDivElement>(null);
  const garden = map.garden && tree.garden !== null;
  const centerTree: TreeState = garden ? tree : { ...tree, garden: null };
  const still = () => calm || reducedMotion();

  // RF-42 CA7: from any Região, one tap back to the Árvore and the Jardim.
  const backToCenter = () => {
    center.current?.scrollIntoView({ behavior: still() ? "auto" : "smooth", block: "start" });
    center.current?.focus({ preventScroll: true });
  };

  // The dive (A2): the camera goes into the tapped Parada, then the Day opens. Web Animations API, inside the content
  // container only, never on the help button (IJ-11). With Modo calmo or reduced motion the Day opens at once.
  // A Day not published yet opens its "Em breve" page (RF-09 CA2) with no dive: there is nothing to dive into.
  const dive = (path: string, day: number, event: MouseEvent<Element>, soon: boolean) => {
    const target = event.currentTarget.closest<HTMLElement>("[data-part='trecho']");
    if (soon || !target || still() || typeof target.animate !== "function") return onOpenStop(path, day);
    const box = target.getBoundingClientRect();
    target.style.transformOrigin = `${event.clientX - box.left}px ${event.clientY - box.top}px`;
    const animation = target.animate(
      [
        { transform: "scale(1)", opacity: 1 },
        { transform: "scale(2.6)", opacity: 0 },
      ],
      { duration: 380, easing: "cubic-bezier(.55,0,.8,.3)", fill: "forwards" },
    );
    animation.onfinish = () => onOpenStop(path, day);
  };

  return (
    // RNF-18 item 2 and IJ-11: movement only inside the content container; the help button is outside it.
    <div className={calm ? "map-root flex flex-col gap-6" : "map-root map-enter flex flex-col gap-6"} data-testid="map">
      <div ref={center} tabIndex={-1} className="map-sky relative scroll-mt-24 overflow-hidden rounded-3xl px-4 pt-10 pb-6 outline-none">
        <Sky calm={calm} />
        <div className="relative rounded-2xl bg-surface p-4 shadow-xl">
          <div className="map-sun pointer-events-none absolute inset-x-6 -top-6 h-24 rounded-full" aria-hidden="true" />
          <h2 className="relative text-xl font-semibold">Centro do Mapa</h2>
          <div className="relative" data-testid="map-center">
            <TreeDrawing tree={centerTree} />
          </div>
          <p className="relative text-lg">{garden ? "Sua Árvore e, junto dela, o Jardim." : "Sua Árvore."}</p>
        </div>
      </div>

      {map.regions.map((region) => {
        const path = labels.paths[region.path];
        const color = path?.color || "#1f5f3f";
        const lit = region.segments.some((segment) => segment.stops.some((stop) => stop.state === "done"));
        return (
          <section
            key={region.path}
            className="map-region relative flex flex-col gap-4 overflow-hidden rounded-3xl px-3 pt-2 pb-4"
            data-part="region"
            data-lit={lit || undefined}
          >
            {/* A line of light from the Árvore to the island; gold, and it stays gold, once a Parada here is done. */}
            <div className={lit ? "map-beam map-beam-lit" : "map-beam"} aria-hidden="true" />
            <MapIsland color={color} symbol={path?.symbol ?? ""} lit={lit} calm={calm} />
            <h2 className="-mt-2 self-center rounded-full bg-surface px-5 py-1 text-2xl font-semibold" style={{ color }}>
              {path?.title || "Região"}
            </h2>
            {region.segments.map((segment) => (
              <div key={segment.id} className="flex flex-col gap-2">
                <div data-part="trecho">
                  <MapTrechoDrawing path={region.path} segment={segment} label={path} labels={labels} calm={calm} onOpenStop={dive} />
                </div>
                {/* In the flow after each Trecho, never floating over a Parada. */}
                <Button variant="secondary" fullWidth onClick={backToCenter}>
                  Voltar ao centro
                </Button>
              </div>
            ))}
          </section>
        );
      })}

      <Card title="Lista do Mapa" headingLevel={2}>
        <MapList map={map} garden={garden} labels={labels} onOpenStop={onOpenStop} />
      </Card>
    </div>
  );
}
