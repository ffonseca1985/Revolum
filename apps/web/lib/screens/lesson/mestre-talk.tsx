"use client";

import type { CSSProperties, ReactNode } from "react";
import { useFollow } from "./follow";
import { Listen } from "../../speech/listen";
import { SageArt, YouArt } from "./talk-art";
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

/** Seconds per letter, and the pause after each line: time for the Mestre to speak and for the person to read. */
const LETTER = 0.028;
const GAP = 0.9;

/**
 * The line appears letter by letter, as if being said (13/12/2026: "as letras vão aparecendo"). Words stay whole on a
 * line (each word is one unbreakable span). CSS only; with Modo calmo or reduced motion, the text is simply there.
 */
function Typed({ text, start }: { text: string; start: number }) {
  const parts = text.split(/(\s+)/);
  const offsets = parts.map((_, k) => parts.slice(0, k).reduce((sum, p) => sum + (/^\s+$/.test(p) ? 1 : p.length), 0));
  return (
    <>
      {parts.map((part, k) =>
        /^\s+$/.test(part) ? (
          part
        ) : (
          <span key={k} className="mestre__word">
            {[...part].map((ch, j) => (
              <span key={j} className="mestre__ch" style={{ animationDelay: `${(start + LETTER * (offsets[k]! + j)).toFixed(3)}s` }}>
                {ch}
              </span>
            ))}
          </span>
        ),
      )}
    </>
  );
}

export function MestreTalk({ lines, children, label = "Conversa com o Mestre", startAt = 0.3 }: { lines: readonly MestreLine[]; children: ReactNode; label?: string; startAt?: number }) {
  const durations = lines.map((line) => LETTER * line.text.length + GAP);
  const timed = lines.map((line, i) => ({ line, start: startAt + durations.slice(0, i).reduce((a, b) => a + b, 0) }));
  const at = startAt + durations.reduce((a, b) => a + b, 0);
  // The screen follows each new line, then comes down to the person's replies.
  const follow = useFollow([...timed.map((t) => t.start), at + 0.2]);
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
          <li key={i} ref={follow(i)} className="mestre__line" data-tone={line.tone} style={{ animationDelay: `${start.toFixed(2)}s` }}>
            <p className="mestre__text" aria-label={line.text}>
              <Typed text={line.text} start={start + 0.15} />
            </p>
            {line.cite ? <p className="mestre__cite">{line.cite}</p> : null}
          </li>
        ))}
        <li className="mestre__listen">
          <Listen text={listen} />
        </li>
      </ol>
      <div className="mestre__you" ref={follow(timed.length)}>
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
