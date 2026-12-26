"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { PlanetBackdrop } from "../planet/planet-backdrop";
import { SkyReal } from "../world/art/sky-real";
import "../world/art/art.css";
import { useWorldScreen } from "../world/world";
import "../world/world.css";
import "./day-world.css";

/**
 * O Dia como caminhada (09/12/2026): the Day happens outdoors, in the morning on the planet. The town stays behind,
 * still; the content walks in front on solid cards (RNF-18 item 8). The way back to the Mapa is always visible; the help
 * pill stays in the header (I10).
 */
export function DayWorld({ children, path }: { children: ReactNode; path?: string }) {
  useWorldScreen();
  return (
    <div className="world world--dawn day-world" data-path={path}>
      <div className="world__sky" aria-hidden="true">
        <SkyReal horizon={0.6} />
      </div>
      <div className="world__backdrop day-world__backdrop" aria-hidden="true">
        <PlanetBackdrop />
      </div>
      {/* Outside the scrolling content, so its fade under the header never hides the way back. */}
      <Link href="/learn" className="day-world__back">
        Voltar ao mapa
      </Link>
      <div className="world__content day-world__content">
        <div className="day-world__column">{children}</div>
      </div>
    </div>
  );
}
