import type { CSSProperties, ReactNode } from "react";
import "./lesson.css";

/** Card of an Item with the hologram edge (A2). A right answer inside it sends one pulse of light (lesson.css). */
export function GlowCard({ children }: { children: ReactNode }) {
  return (
    <div className="lesson-card">
      <i aria-hidden="true" className="lesson-card__sheen" />
      {children}
    </div>
  );
}

/** Progress as a bar of light with the name of the phase; "Passo X de Y" in text. Steps, never time (I27). */
export function LessonPhases({ current, total, phase }: { current: number; total: number; phase: string }) {
  return (
    <div className="lesson-phases flex flex-col gap-2">
      <p className="text-base text-muted">
        <span className="lesson-phases__name font-semibold">{phase}</span> · <span>{`Passo ${current} de ${total}`}</span>
      </p>
      <div aria-hidden="true" className="lesson-phases__track">
        <div className="lesson-phases__fill" style={{ "--p": current / total } as CSSProperties} />
      </div>
    </div>
  );
}

/**
 * The narrator of Renovar a Mente: a wise neighbor, the voice of the app (no historical character, so no "fala
 * imaginada" seal). Never sad, never asks for anything. The text stays on the solid balloon.
 */
export function Voice({ children }: { children: ReactNode }) {
  return (
    <figure className="lesson-voice">
      <figcaption className="lesson-voice__who text-lg font-semibold">
        <svg aria-hidden="true" viewBox="0 0 48 48" className="lesson-voice__face">
          <circle cx="24" cy="24" r="24" fill="#e6edfa" />
          <g className="lesson-voice__body">
            <path d="M10 48c1-9 7-13 14-13s13 4 14 13z" fill="#1f5f3f" />
            <circle cx="24" cy="22" r="10" fill="#f3d2b3" />
            <path d="M24 12c-1-4 1-7 5-8-1 4-2 6-5 8zm0 0c-2-3-5-3-7-2 2 2 4 3 7 2z" fill="#86d1a8" />
            <g className="lesson-voice__eyes" fill="#14203a">
              <circle cx="20.5" cy="21.5" r="1.4" />
              <circle cx="27.5" cy="21.5" r="1.4" />
            </g>
            <path d="M20.5 26q3.5 2.6 7 0" stroke="#14203a" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          </g>
        </svg>
        Vizinho sábio
      </figcaption>
      <div className="lesson-voice__balloon">{children}</div>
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
