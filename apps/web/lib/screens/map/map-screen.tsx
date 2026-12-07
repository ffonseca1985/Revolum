"use client";

import type { MapState, TreeState } from "@evolum/economy/domain";
import { Card } from "@evolum/ui/card";
import { useEffect, useRef, type CSSProperties, type MouseEvent } from "react";
import { TreeDrawing } from "../tree/tree-drawing";
import { isComingSoon, mapDayTitle, type MapLabels } from "./labels";
import { MapIsland, MapTrechoDrawing } from "./map-drawing";
import { MapList } from "./map-list";
import { PathSymbolIcon } from "./path-symbols";
import { glowOf } from "./region-look";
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

const STARS = Array.from({ length: 12 }, (_, i) => ({ x: (i * 73 + 17) % 340, y: (i * 41 + 9) % 127, r: 0.7 + (i % 3) * 0.3 }));

/** The sky behind the Árvore: three paper layers drifting slowly (A2 parallax, at most three layers, RNF-18 item 4). */
function Sky({ calm }: { calm: boolean }) {
  const drift = (name: string) => (calm ? "map-layer" : `map-layer ${name}`);
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <svg viewBox="0 0 340 200" preserveAspectRatio="xMidYMid slice" className={drift("map-drift-slow")}>
        <circle cx="270" cy="66" r="37" fill="#e8b66b" opacity=".12" />
        <path d="M281 44c-14 3-23 16-21 29 2 9 8 16 17 19-13 3-27-3-32-16-6-15 3-31 19-35 6-2 12-1 17 3Z" fill="#ffe2a1" />
        <path d="M-20 151c48-10 70-32 114-22 12 3 15 1 26-1 30-9 49 3 67 8 24 6 35-10 62-9 42 1 58-15 108-21" fill="none" stroke="#b7ded4" strokeWidth="1" opacity=".25" />
        <g fill="#b7e2d8" opacity=".62">
          {STARS.map((star, i) => (
            <circle
              key={i}
              className={i < 4 && !calm ? "map-twinkle" : undefined}
              cx={star.x}
              cy={star.y}
              r={star.r}
              style={i < 4 ? { animationDelay: `-${i * 0.55}s` } : undefined}
            />
          ))}
        </g>
      </svg>
      <svg viewBox="0 0 340 200" preserveAspectRatio="none" className={drift("map-drift")}>
        <path d="M-40 166C16 118 47 156 89 125S133 115 165 136 234 144 258 119 312 105 381 142V204H-40Z" fill="#315863" />
        <path d="M-6 98c17-7 38-17 56-15l27 10-28 4-20 12-16-4Z" fill="#679182" />
        <path d="m-6 98 35 11 20-12 28-4-25 16-24 7Z" fill="#254a52" />
        <path d="m296 110 27-11 36 2 8 12-28 9-25-4Z" fill="#597e80" />
      </svg>
      <svg viewBox="0 0 340 200" preserveAspectRatio="none" className={drift("map-drift-fast")}>
        <path d="M-40 188c100-24 150-10 210-22 70-14 130 2 230-10v56H-40z" fill="#1d4149" />
        <path d="M-26 183 39 171l27 10-50 9-42-3Zm290 4 39-12 64 5-43 13Z" fill="#37665f" />
        <path d="M28 173c-9-19-15-21-15-21 0 9 5 15 15 21Zm2 1c7-16 15-22 21-23-2 9-9 17-21 23Z" fill="#86ac83" />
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
  const camera = useRef<Animation | null>(null);
  useEffect(() => () => camera.current?.cancel(), []);
  const sections = useRef(new Map<string, HTMLElement>());
  const garden = map.garden && tree.garden !== null;
  const centerTree: TreeState = garden ? tree : { ...tree, garden: null };
  const still = () => calm || reducedMotion();

  const goTo = (target: HTMLElement | null | undefined) => {
    target?.scrollIntoView({ behavior: still() ? "instant" : "smooth", block: "start" });
    target?.focus({ preventScroll: true });
  };
  const suggestedRegion = map.regions.find((region) => region.segments.some((segment) => segment.stops.some((stop) => stop.suggested)));
  const suggested = suggestedRegion?.segments.flatMap((segment) => segment.stops).find((stop) => stop.suggested);
  const suggestedPath = suggestedRegion && labels.paths[suggestedRegion.path];
  const suggestedDay = suggested && suggestedPath?.days[suggested.day];

  // The dive (A2): the camera goes into the tapped Parada, then the Day opens. Web Animations API, inside the content
  // container only, never on the help button (IJ-11). With Modo calmo or reduced motion the Day opens at once.
  // A Day not published yet opens its "Em breve" page (RF-09 CA2) with no dive: there is nothing to dive into.
  const enterStop = (path: string, day: number, stage?: Element | null, origin = "50% 55%") => {
    if (camera.current) return;
    if (!stage || still() || typeof stage.animate !== "function") return onOpenStop(path, day);
    const animation = stage.animate(
      [
        { transform: "scale(1)", opacity: 1 },
        { transform: "scale(1.14)", opacity: 1, offset: 0.55 },
        { transform: "scale(1.62)", opacity: 0 },
      ].map((frame) => ({ ...frame, transformOrigin: origin })),
      { duration: 340, easing: "cubic-bezier(.33,.03,.73,1)", fill: "forwards" },
    );
    camera.current = animation;
    animation.onfinish = () => {
      camera.current = null;
      animation.cancel();
      onOpenStop(path, day);
    };
    animation.oncancel = () => { camera.current = null; };
  };

  const dive = (path: string, day: number, event: MouseEvent<Element>, soon: boolean) => {
    const target = event.currentTarget.closest("svg");
    if (soon || !target) return enterStop(path, day);
    const box = target.getBoundingClientRect();
    enterStop(path, day, target, `${event.clientX - box.left}px ${event.clientY - box.top}px`);
  };

  return (
    // RNF-18 item 2 and IJ-11: movement only inside the content container; the help button is outside it.
    <div className={calm ? "map-root flex flex-col gap-6" : "map-root map-enter flex flex-col gap-6"} data-testid="map">
      <div className="map-overview">
        <div ref={center} tabIndex={-1} className="map-sky">
          <div className="map-hero-copy">
            <h1 className="map-title">Mapa</h1>
            <p>Escolha uma Parada para aprender no seu ritmo.</p>
          </div>
          <div className="map-hero-art" data-testid="map-center">
            <Sky calm={calm} />
            <TreeDrawing tree={centerTree} landscape />
          </div>
          <div className="map-hero-caption">
            <h2>Centro do Mapa</h2>
            <p>{garden ? "Sua Árvore e o Jardim" : "Sua Árvore"}</p>
          </div>
          {suggestedRegion && suggested && suggestedPath && !isComingSoon(suggested, suggestedDay) ? (
            <div className="map-next-area">
              <button type="button" className="map-next" onClick={() => enterStop(suggestedRegion.path, suggested.day, center.current?.querySelector(".map-hero-art"))}>
                <span className="map-next-icon">
                  <PathSymbolIcon symbol={suggestedPath.symbol} color={suggestedPath.color} glow={glowOf(suggestedPath.color)} />
                </span>
                <span className="map-next-label">
                  <strong>{suggested.state === "in_progress" ? "Continuar a Lição" : "Começar a Lição"}</strong>
                  <span>{mapDayTitle(suggestedDay) ?? suggestedPath.title}</span>
                </span>
                <span className="map-next-arrow" aria-hidden="true">→</span>
              </button>
            </div>
          ) : null}
        </div>

        <div className="map-controls">
          <div className="map-index">
            <div className="map-index-heading">
              <h2>Trilhas</h2>
              <a href="#lista-do-mapa" className="map-list-link">Ver em lista</a>
            </div>
            <ul aria-label="Trilhas do Mapa">
              {map.regions.map((region) => {
                const label = labels.paths[region.path];
                const color = label?.color || "#1f5f3f";
                return (
                  <li key={region.path}>
                    <button type="button" onClick={() => goTo(sections.current.get(region.path))}>
                      <PathSymbolIcon symbol={label?.symbol ?? ""} color={color} glow={glowOf(color)} size={22} />
                      {label?.title || "Região"}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <div className="map-regions">
        {map.regions.map((region) => {
          const path = labels.paths[region.path];
          const color = path?.color || "#1f5f3f";
          const glow = glowOf(color);
          const lit = region.segments.some((segment) => segment.stops.some((stop) => stop.state === "done"));
          return (
            <section
              key={region.path}
              ref={(node) => {
                if (node) sections.current.set(region.path, node);
                else sections.current.delete(region.path);
              }}
              tabIndex={-1}
              className="map-region"
              data-part="region"
              data-lit={lit || undefined}
              style={{ "--region-glow": glow } as CSSProperties}
            >
              <div className="map-region-header">
                <span className={lit ? "map-beam map-beam-lit" : "map-beam"} aria-hidden="true" />
                <MapIsland color={color} glow={glow} symbol={path?.symbol ?? ""} lit={lit} calm={calm} />
                <h2>{path?.title || "Região"}</h2>
              </div>
              {region.segments.map((segment) => (
                <div key={segment.id} className="flex flex-col gap-2">
                  <div data-part="trecho">
                    <MapTrechoDrawing path={region.path} segment={segment} label={path} labels={labels} glow={glow} calm={calm} onOpenStop={dive} />
                  </div>
                  {/* In the flow after each Trecho, never floating over a Parada. */}
                  <button type="button" className="map-back" onClick={() => goTo(center.current)}><span aria-hidden="true">↑</span> Voltar ao centro</button>
                </div>
              ))}
            </section>
          );
        })}
      </div>

      <div id="lista-do-mapa" tabIndex={-1}>
        <Card title="Lista do Mapa" headingLevel={2}>
          <MapList map={map} garden={garden} labels={labels} onOpenStop={onOpenStop} />
        </Card>
      </div>
    </div>
  );
}
