"use client";

import type { ReactNode } from "react";
import { SceneryArt, TravelerArt } from "../planet/planet-art";
import { WorldScene } from "../world/world";
import "./me-world.css";

/** The traveler's house at dusk: hill, house, lamp. Decoration only (aria-hidden), nothing moves. */
function House() {
  return (
    <div className="me-house">
      <span className="me-house__hill" />
      <span className="me-house__lamp">
        <SceneryArt kind="lamp" tone={0} />
      </span>
      <span className="me-house__home">
        <SceneryArt kind="house-a" tone={0} />
      </span>
      <span className="me-house__traveler">
        <TravelerArt />
      </span>
    </div>
  );
}

/**
 * Eu as the traveler's house (09/12/2026): how the person is today at the door, the notebook and kept sayings on the
 * table, who lives here (the profiles of this device). Same content and rules as before; only the place changed.
 */
export function MeWorld({ left, right }: { left: ReactNode; right: ReactNode }) {
  return (
    <WorldScene sky="dusk" current="/me" backdrop={<House />}>
      <div className="me-world">
        <header className="me-world__head">
          <h1 className="me-world__title">Eu</h1>
          <p className="me-world__lead">Sua casa no planeta. O que é seu fica aqui, neste celular.</p>
        </header>
        <div className="me-world__grid">
          <div className="me-world__col">{left}</div>
          <div className="me-world__col me-world__col--right">{right}</div>
        </div>
      </div>
    </WorldScene>
  );
}
