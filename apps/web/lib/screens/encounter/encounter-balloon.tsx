"use client";

import { useEffect, useRef, useState } from "react";
import { keepSaying, listKeptSayings } from "../../local/kept-sayings";
import "./encounter.css";

/**
 * Encontro no planeta (RF-67, RN-169; Revisão 3.2.1, faixa P2). The figure says one saying, whole at once (never
 * letter by letter), with "Para levar" (one action outside the screen) and "Levar comigo". A philosopher speaks in a
 * cloud balloon; a figure of faith speaks in a sober card, with the generated label, context line and reference (Voz
 * da fonte, I59). No button to a Parada, Região or "next sage" (item 7). Nothing is stored except "Levar comigo" (I60).
 */
export interface EncounterFigure {
  readonly id: string;
  readonly name: string;
  readonly tradition: "filosofia" | "biblia" | "judaica";
}

export interface EncounterSaying {
  readonly id: string;
  readonly speech_kind: "source" | "imagined";
  readonly text: string;
  readonly reference: string | null;
  readonly context_line: string | null;
  readonly take: string;
}

export interface EncounterBalloonProps {
  readonly figure: EncounterFigure;
  readonly saying: EncounterSaying;
  /** null for a visitor without profile: "Levar comigo" does not show. */
  readonly profileId: string | null;
  readonly onClose: () => void;
}

/** RF-67 CA6: the label of the kind is generated, never typed. */
const KIND_LABEL: Record<EncounterFigure["tradition"], string> = {
  filosofia: "Filósofo",
  biblia: "Na Bíblia",
  judaica: "Sábio da tradição judaica",
};

export function EncounterBalloon({ figure, saying, profileId, onClose }: EncounterBalloonProps) {
  const [kept, setKept] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const faith = figure.tradition !== "filosofia";

  useEffect(() => {
    // RN-169 item 8: focus goes to the balloon when it opens.
    box.current?.focus();
    if (!profileId) return;
    let alive = true;
    void listKeptSayings(profileId)
      .then((all) => alive && setKept(all.some((k) => k.saying_id === saying.id)))
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [profileId, saying.id]);

  const keep = () => {
    if (!profileId || kept) return;
    setKept(true);
    void keepSaying(profileId, saying.id).catch(() => setKept(false));
  };

  const tag = saying.speech_kind === "imagined" ? "fala imaginada" : `${saying.reference ?? ""}${faith ? " · texto recontado" : ""}`;

  return (
    <div
      ref={box}
      tabIndex={-1}
      role="dialog"
      aria-label={`${figure.name} fala`}
      className={faith ? "encounter encounter--faith" : "encounter encounter--cloud"}
      data-testid="encounter"
    >
      <div className="encounter__head">
        <span className="encounter__name">
          {figure.name} <span className="encounter__kind">{KIND_LABEL[figure.tradition]}</span>
        </span>
        <button type="button" className="encounter__close" aria-label="Fechar" onClick={onClose}>
          ×
        </button>
      </div>
      {faith && saying.context_line ? <p className="encounter__context">{saying.context_line}</p> : null}
      <p className="encounter__text" aria-live="polite">
        {saying.text}
      </p>
      <p className="encounter__tag">{tag}</p>
      {!faith || saying.take ? (
        <p className="encounter__take">
          <strong>Para levar:</strong> {saying.take}
        </p>
      ) : null}
      {profileId ? (
        <button type="button" className="encounter__keep" onClick={keep} aria-pressed={kept}>
          {kept ? "Guardado" : "Levar comigo"}
        </button>
      ) : null}
    </div>
  );
}
