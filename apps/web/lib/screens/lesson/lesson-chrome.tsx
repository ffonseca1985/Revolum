import type { CSSProperties, ReactNode } from "react";
import { TravelerArt } from "../planet/planet-art";
import { SageArt } from "./talk-art";
import "./lesson.css";
import "./talk.css";

/** Card of an Item with the hologram edge (A2). A right answer inside it sends one pulse of light (lesson.css). */
export function GlowCard({ children }: { children: ReactNode }) {
  return (
    <div className="lesson-card">
      <i aria-hidden="true" className="lesson-card__sheen" />
      {children}
    </div>
  );
}

/**
 * Progress as a trail of stones (o Dia como caminhada, 09/12/2026): the traveler stands on the current stone, the ones
 * behind are lit. "Passo X de Y" stays in text. Steps, never time (I27). Long Days fold into at most 16 stones.
 */
export function LessonPhases({ current, total, phase }: { current: number; total: number; phase: string }) {
  const stones = Math.min(total, 16);
  const here = Math.min(stones - 1, Math.floor(((current - 1) * stones) / Math.max(1, total)));
  return (
    <div className="lesson-phases flex flex-col gap-2">
      <p className="text-base text-muted">
        <span className="lesson-phases__name font-semibold">{phase}</span> · <span>{`Passo ${current} de ${total}`}</span>
      </p>
      <div aria-hidden="true" className="lesson-phases__track">
        <div className="lesson-phases__fill" style={{ "--p": current / total } as CSSProperties} />
      </div>
      <ol aria-hidden="true" className="lesson-trail" style={{ "--n": stones } as CSSProperties}>
        {Array.from({ length: stones }, (_, i) => (
          <li key={i} className="lesson-trail__stone" data-state={i < here ? "lit" : i === here ? "here" : undefined}>
            {i === here ? <TravelerArt /> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * The narrator of Renovar a Mente: a wise neighbor, the voice of the app (no historical character, so no "fala
 * imaginada" seal). Never sad, never asks for anything. The text stays on the solid balloon.
 */
export function Voice({ children }: { children: ReactNode }) {
  return (
    <figure className="lesson-voice talk__side talk__side--sage talk-voice">
      <div className="lesson-voice__balloon talk__balloon talk__balloon--sage">{children}</div>
      <figcaption className="talk__figure">
        <SageArt />
        <span className="talk__name">Vizinho sábio</span>
      </figcaption>
    </figure>
  );
}

const ICON = { correct: "✦", incorrect: "→", info: "i" } as const;

/** Answer feedback, announced politely (RF-11 CA4). The title says the result in words; color is never the only signal. */
export function LessonFeedback({ kind, title, children }: { kind: keyof typeof ICON; title: string; children: ReactNode }) {
  return (
    <div role="status" data-kind={kind} className="lesson-feedback flex-col gap-1 text-lg">
      <p className="flex items-start gap-3 font-semibold">
        <span aria-hidden="true" className="lesson-feedback__icon">
          {ICON[kind]}
        </span>
        {title}
      </p>
      {children}
    </div>
  );
}
