"use client";

import { EncounterBalloon, type EncounterFigure, type EncounterSaying } from "../encounter/encounter-balloon";
import { PersonReal } from "../world/art/people-real";
import { FigureArt } from "./planet-art";
import "./planet-talk.css";

/**
 * O sábio vem conversar (12/12/2026). When the traveler stops near a philosopher (or taps a figure of faith, m C-1),
 * the world dims, the figure turns to the person, big, and speaks in its balloon (the Encontro, RF-67, with "Para
 * levar" and "Levar comigo"). Then the person answers in their own balloon: "Conte mais" (the next saying, only when
 * there is one) or "Seguir caminho". Nothing is stored but what the person chooses to keep (I60).
 */
export function PlanetTalk({
  figure,
  saying,
  profileId,
  more,
  onMore,
  onClose,
}: {
  figure: EncounterFigure;
  saying: EncounterSaying;
  profileId: string | null;
  more: boolean;
  onMore: () => void;
  onClose: () => void;
}) {
  return (
    <div className="ptalk" data-tradition={figure.tradition}>
      <div className="ptalk__shade" aria-hidden="true" />
      <div className="ptalk__figure ptalk__figure--sage" aria-hidden="true">
        <span className="ptalk__art">
          <FigureArt id={figure.id} tradition={figure.tradition} />
        </span>
        <span className="ptalk__name">{figure.name}</span>
      </div>
      <div className="ptalk__balloon ptalk__balloon--sage" key={saying.id}>
        <EncounterBalloon figure={figure} saying={saying} profileId={profileId} onClose={onClose} />
      </div>
      <div className="ptalk__figure ptalk__figure--you" aria-hidden="true">
        <PersonReal className="ptalk__you" />
        <span className="ptalk__name ptalk__name--you">Você</span>
      </div>
      <div className="ptalk__balloon ptalk__balloon--you" role="group" aria-label="Sua resposta">
        <span className="ptalk__kicker">Você responde</span>
        {more ? (
          <button type="button" className="ptalk__option" onClick={onMore}>
            Conte mais
          </button>
        ) : null}
        <button type="button" className="ptalk__option" onClick={onClose}>
          Seguir caminho
        </button>
      </div>
    </div>
  );
}
