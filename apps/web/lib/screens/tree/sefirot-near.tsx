"use client";

import { SEFIROT, type Sefira } from "../world/art/sefirot";

/**
 * Chegar perto de uma Sefirá (pedido do fundador, 12/12/2026): pointing at it, focusing it or tapping it shows what the
 * tradition says and how the game touches the same theme. Over the drawing, one button per Sefirá at its place
 * (TreeReal's 520 × 560 frame). Nothing is stored and nothing changes in the tree (F-03a, I5).
 */
const W = 520;
const H = 560;

export function SefirotSpots({ near, onNear }: { near: Sefira | null; onNear: (s: Sefira) => void }) {
  return (
    <div className="sefirot-near" role="group" aria-label="As dez Sefirot: escolha uma para saber mais">
      {SEFIROT.map((s) => (
        <button
          key={s.id}
          type="button"
          className="sefirot-near__spot"
          data-on={near?.id === s.id || undefined}
          style={{ left: `${(s.x / W) * 100}%`, top: `${(s.y / H) * 100}%` }}
          aria-label={`${s.name}, ${s.meaning}`}
          aria-pressed={near?.id === s.id}
          onPointerEnter={() => onNear(s)}
          onFocus={() => onNear(s)}
          onClick={() => onNear(s)}
        />
      ))}
    </div>
  );
}

/** The card of the Sefirá the person came near; it sits in the right column of Minha Árvore. */
export function SefirotCard({ near }: { near: Sefira | null }) {
  return (
    <li data-part="sefirot" className="world-card tree-world__part sefirot-near__card" aria-live="polite">
      {near ? (
        <>
          <span className="world-kicker world-kicker--gold">
            {near.name} · {near.meaning}
          </span>
          <p className="sefirot-near__about">{near.about}</p>
          <p className="sefirot-near__game">
            <strong>No jogo: </strong>
            {near.game}
          </p>
          <figure className="sefirot-near__teaching">
            <span className="world-kicker">Ensinamento</span>
            <blockquote>“{near.teaching}”</blockquote>
            <figcaption>{near.source}</figcaption>
          </figure>
        </>
      ) : (
        <>
          <span className="world-kicker world-kicker--gold">As dez Sefirot</span>
          <p className="sefirot-near__about">Na tradição judaica, a Árvore da Vida tem dez Sefirot. Elas estão inteiras na sua árvore desde o primeiro dia e são iguais para todo mundo; os seus galhos crescem em direção a elas.</p>
          <p className="sefirot-near__game">Toque numa das luzes para saber o que ela é, como o jogo conversa com ela e um ensinamento dos sábios.</p>
        </>
      )}
    </li>
  );
}
