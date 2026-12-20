"use client";

import { useEffect, type ReactNode } from "react";
import { SkyReal } from "./art/sky-real";
import { useSkyTime } from "./sky-time";
import "./art/art.css";
import { SkyIslands, type IslandHref } from "./sky-islands";
import "./world.css";

/**
 * The whole screen as one place (modo web, opção B de 09/12/2026): a sky for the time of the tab, the other tabs as
 * islands, and the page's content in front. The header floats above with the help pill, still and always visible
 * (I10, RNF-18 item 2). Nothing here moves with Modo calmo or reduced motion (tokens.css stops every animation).
 */
export type WorldSky = "dawn" | "dusk" | "night";

export function useWorldScreen() {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.world = "on";
    return () => {
      delete root.dataset.world;
    };
  }, []);
}

/**
 * `sky` is the look the screen was drawn for; since 19/12/2026 the sky itself follows the hour on every screen
 * (sky-time.ts), and `data-phase` lets a screen keep its text readable over a day or a night sky.
 */
export function WorldScene({ sky, current, backdrop, children }: { sky: WorldSky; current: IslandHref; backdrop?: ReactNode; children: ReactNode }) {
  useWorldScreen();
  const { phase } = useSkyTime();
  return (
    <div className={`world world--${sky}`} data-phase={phase}>
      <div className="world__sky" aria-hidden="true">
        <SkyReal horizon={0.58} />
      </div>
      {backdrop ? <div className="world__backdrop" aria-hidden="true">{backdrop}</div> : null}
      <div className="world__content">
        <SkyIslands current={current} />
        {children}
      </div>
    </div>
  );
}

/** Jornada A (DF-1): where the Trilha ativa goes and how far, in Paradas, never in points (I5, I48). */
export interface Journey {
  readonly title: string;
  readonly done: number;
  readonly total: number;
}

export function JourneyCard({ journey, className = "" }: { journey: Journey; className?: string }) {
  return (
    <div className={`world-card world-journey ${className}`}>
      <span className="world-kicker world-kicker--blue">Sua jornada</span>
      <strong className="world-journey__title">{journey.title}</strong>
      <span className="world-journey__steps" aria-hidden="true">
        {Array.from({ length: journey.total }, (_, i) => (
          <span key={i} data-state={i < journey.done ? "done" : i === journey.done ? "next" : undefined} />
        ))}
      </span>
      <span className="world-journey__text">{journey.done >= journey.total ? "Você chegou ao fim desta trilha." : "A próxima parada está acesa no mapa."}</span>
    </div>
  );
}
