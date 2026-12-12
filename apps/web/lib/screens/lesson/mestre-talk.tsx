"use client";

import type { CSSProperties, ReactNode } from "react";
import { Listen } from "../../speech/listen";
import { SageArt, SpokenWords, YouArt } from "./talk-art";
import "./talk.css";
import "./mestre-talk.css";

/**
 * A conversa com o Mestre (fundador, 12/12/2026: "o Mestre é o guru, ele que sugere a lição; é uma conversa"). The
 * Mestre speaks line by line, each in its own balloon; then the person's turn comes, and the choices are the person's
 * own replies, in their balloon. Only opacity and transform move (with Modo calmo everything is simply there).
 */
export interface MestreLine {
  readonly text: string;
  /** Shown under the line, e.g. "Mateus 10:16 (adaptado)". */
  readonly cite?: string | undefined;
  /** "lei" marks a command of the Bible, drawn as a scroll. */
  readonly tone?: "lei" | "historia" | "sabios" | undefined;
}

const STEP = 0.055;
const GAP = 0.7;

export function MestreTalk({ lines, children, label = "Conversa com o Mestre" }: { lines: readonly MestreLine[]; children: ReactNode; label?: string }) {
  const durations = lines.map((line) => STEP * line.text.split(/\s+/).filter(Boolean).length + GAP);
  const timed = lines.map((line, i) => ({ line, start: 0.3 + durations.slice(0, i).reduce((a, b) => a + b, 0) }));
  const at = 0.3 + durations.reduce((a, b) => a + b, 0);
  const listen = lines.map((l) => l.text).join(" ");
  return (
    <section className="mestre" aria-label={label} style={{ "--you-at": `${at.toFixed(2)}s` } as CSSProperties}>
      <div className="mestre__sage">
        <figure className="mestre__figure" aria-hidden="true">
          <SageArt />
        </figure>
        <span className="talk__name">Mestre</span>
      </div>
      <ol className="mestre__lines">
        {timed.map(({ line, start }, i) => (
          <li key={i} className="mestre__line" data-tone={line.tone} style={{ animationDelay: `${start.toFixed(2)}s` }}>
            <p className="mestre__text">
              <SpokenWords text={line.text} start={start + 0.15} step={STEP} />
            </p>
            {line.cite ? <p className="mestre__cite">{line.cite}</p> : null}
          </li>
        ))}
        <li className="mestre__listen">
          <Listen text={listen} />
        </li>
      </ol>
      <div className="mestre__you">
        <div className="mestre__replies">
          <span className="talk__kicker talk__kicker--you">Você responde</span>
          {children}
        </div>
        <figure className="mestre__you-figure" aria-hidden="true">
          <YouArt />
        </figure>
      </div>
    </section>
  );
}
