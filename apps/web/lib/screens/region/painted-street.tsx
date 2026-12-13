"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { PersonReal, TRAVELER } from "../world/art/people-real";
import "./painted-street.css";

/**
 * A rua pintada (fundador, 13/12/2026: "tem como o Evolum ter essa cara?"; F-21). One painted scene per Região, under
 * a live layer: real buttons over the painted signs, the traveler walking to the house you touch, and "Entrar" when
 * the traveler arrives. The street below stays the accessible list of doors (RF-61), so nothing depends on the
 * picture. Prototype: the scene is the founder's reference image, softened; final art comes from an illustrator [F].
 */
export interface PaintedHouse {
  readonly id: string;
  readonly name: string;
  readonly practice: string;
  /** Where the sign is, in % of the picture. */
  readonly x: number;
  readonly y: number;
  /** Where the traveler stops, in % of the picture. */
  readonly door: { readonly x: number; readonly y: number };
  readonly enter: { readonly kind: "day"; readonly onEnter: () => void } | { readonly kind: "link"; readonly href: string };
  readonly preview?: boolean;
}

const START = { x: 44, y: 97 };

export function PaintedStreet({ houses, alt }: { houses: readonly PaintedHouse[]; alt: string }) {
  const [at, setAt] = useState<string | null>(null);
  const here = houses.find((h) => h.id === at);
  const pos = here?.door ?? START;
  return (
    <figure className="painted">
      <picture>
        <source media="(max-width: 47.99rem)" srcSet="/art/regioes/feira-800.webp" />
        <img className="painted__img" src="/art/regioes/feira-1320.webp" alt={alt} width={1320} height={680} decoding="async" />
      </picture>
      <span className="painted__traveler" aria-hidden="true" style={{ left: `${pos.x}%`, top: `${pos.y}%` } as CSSProperties}>
        <PersonReal look={TRAVELER} />
      </span>
      {houses.map((h) => (
        <div key={h.id} className="painted__house" data-here={at === h.id || undefined} style={{ left: `${h.x}%`, top: `${h.y}%` }}>
          <button type="button" className="painted__sign" aria-expanded={at === h.id} onClick={() => setAt(h.id)}>
            <span className="painted__diamond" aria-hidden="true" />
            <span className="painted__name">{h.name}</span>
            <span className="painted__practice">
              {h.practice}
              {h.preview ? " · prévia" : ""}
            </span>
          </button>
          {at === h.id ? (
            h.enter.kind === "day" ? (
              <button type="button" className="painted__enter" onClick={h.enter.onEnter}>
                Entrar
              </button>
            ) : (
              <Link href={h.enter.href} className="painted__enter">
                Entrar
              </Link>
            )
          ) : null}
        </div>
      ))}
      <figcaption className="sr-only">{alt}</figcaption>
    </figure>
  );
}
