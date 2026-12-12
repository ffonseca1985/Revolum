"use client";

import Link from "next/link";
import { useState } from "react";
import type { MapRegion } from "@evolum/economy/domain";
import { type MapLabels, isComingSoon, stopStateText, stopTitle, treasureName } from "../map/labels";
import { PathSymbolIcon } from "../map/path-symbols";
import { HouseReal } from "../world/art/house-real";
import { PersonReal, TRAVELER } from "../world/art/people-real";
import { StallReal } from "../world/art/places-real";
import { SkyReal } from "../world/art/sky-real";
import { useWorldScreen } from "../world/world";
import "../world/art/art.css";
import "../world/world.css";
import "./region-view.css";

/**
 * Vista da Região (RF-61; proposta "da porta à volta para Casa", 12/12/2026). The place between the planet and the
 * Lição: where it leads (the destination, a capacity in life), its phases with names, every Parada with its state in
 * words and shape (never only color), the Guardião with its Tesouro announced before, and "faltam N" only here
 * (DF-1, RN-175). Every Parada opens (I1, I38). Nothing here is stored; the Day opens through `onOpenStop`.
 */
export interface RegionViewProps {
  readonly region: MapRegion;
  readonly labels: MapLabels;
  readonly destination: string | null;
  readonly onOpenStop: (day: number) => void;
  readonly onHome: () => void;
}

const MARK = { done: "✓", in_progress: "◐", new: "○" } as const;
const AWNINGS = ["#3d5a80", "#2f7a5a", "#6b4f7a", "#3a5a6b"] as const;

export function RegionView({ region, labels, destination, onOpenStop, onHome }: RegionViewProps) {
  useWorldScreen();
  const label = labels.paths[region.path];
  const title = label?.title || "Região";
  const stops = region.segments.flatMap((s) => s.stops);
  const left = stops.filter((s) => s.state !== "done").length;
  const next = stops.find((s) => s.suggested) ?? stops.find((s) => s.state !== "done") ?? stops[0];
  const market = /renovar|dinheiro|feira/i.test(region.path);

  return (
    <div className="region" data-path={region.path}>
      <div className="region__scene" aria-hidden="true">
        <SkyReal horizon={0.42} />
        <div className="region__ground" />
        <div className="region__row">
          {AWNINGS.map((awning, i) =>
            market ? (
              <span key={awning} className="region__stall">
                <StallReal awning={awning} seed={i + 1} />
              </span>
            ) : (
              <span key={awning} className="region__house">
                <HouseReal shape={i % 3} tone={i + 1} seed={i + 3} scale={0.9} />
              </span>
            ),
          )}
        </div>
        <span className="region__traveler">
          <PersonReal look={TRAVELER} />
        </span>
      </div>

      <div className="region__content">
        <header className="world-card region__head">
          <span className="world-kicker world-kicker--blue">Você chegou · {title}</span>
          <h1 className="region__title">{destination || title}</h1>
          {left > 0 ? <p className="region__left">Faltam {left} {left === 1 ? "parada" : "paradas"} para o fim deste caminho.</p> : <p className="region__left">Você terminou este caminho. As ferramentas ficam com você.</p>}
        </header>

        {region.segments.map((segment, index) => {
          const segTitle = label?.segments[segment.id] ?? `Fase ${index + 1}`;
          return (
            <section key={segment.id} className="world-card region__phase" aria-labelledby={`fase-${segment.id}`}>
              <h2 id={`fase-${segment.id}`} className="region__phase-title">
                <span className="world-kicker">Fase {index + 1}</span> {segTitle}
              </h2>
              <ol className="region__stops">
                {segment.stops.map((stop) => {
                  const day = label?.days[stop.day];
                  const soon = isComingSoon(stop, day);
                  const state = stopStateText(stop, day);
                  return (
                    <li key={stop.day} className="region__stop" data-state={stop.state} data-soon={soon || undefined} data-boss={stop.boss || undefined}>
                      <button type="button" className="region__stop-btn" onClick={() => onOpenStop(stop.day)} aria-label={`Dia ${stop.day}: ${stopTitle(day)}, ${state}${stop.boss ? ", Guardião" : ""}${stop.suggested ? ", sugerida" : ""}`}>
                        <span className="region__stone" aria-hidden="true">
                          {stop.boss ? "◇" : soon ? "…" : MARK[stop.state]}
                        </span>
                        <span className="region__stop-text">
                          <span className="region__stop-title">
                            {stop.day} · {stopTitle(day)}
                          </span>
                          <span className="region__stop-state">
                            {stop.boss ? "Guardião · " : ""}
                            {state}
                          </span>
                        </span>
                        {stop.suggested ? <span className="region__sug">Sugerida</span> : null}
                      </button>
                    </li>
                  );
                })}
              </ol>
              {segment.treasure ? (
                <p className="region__treasure">
                  {segment.treasure.kept ? "Guardado no Caderno: " : "Ao concluir o Guardião, você guarda: "}
                  <strong>{treasureName(labels, segment.treasure.id)}</strong>
                </p>
              ) : null}
            </section>
          );
        })}

        {left === 0 ? <Graduation region={region} labels={labels} onHome={onHome} /> : null}

        <div className="region__actions" hidden={left === 0}>
          {next ? (
            <button type="button" className="region__go" onClick={() => onOpenStop(next.day)}>
              {label?.symbol ? <PathSymbolIcon symbol={label.symbol} color="#ffffff" glow={label.color} size={22} /> : null}
              Continuar: Dia {next.day}
            </button>
          ) : null}
          <button type="button" className="region__home" onClick={onHome}>
            Voltar para casa
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Formatura (proposta 12/12/2026; I4, RN-175): the path ends and the person leaves with what they kept. Three equal
 * ways out, none bigger than the other: leaving the app is a good ending, not a loss (no streak, no "volte amanhã").
 */
function Graduation({ region, labels, onHome }: { region: MapRegion; labels: MapLabels; onHome: () => void }) {
  const [gone, setGone] = useState(false);
  const kept = region.segments.flatMap((s) => (s.treasure?.kept ? [treasureName(labels, s.treasure.id)] : []));
  return (
    <section className="world-card region__graduation" aria-labelledby="region-graduation">
      <h2 id="region-graduation" className="region__plaza">Você terminou este caminho</h2>
      <p>Estas ferramentas ficam com você, com ou sem o app.</p>
      {kept.length > 0 ? (
        <ul className="region__kept">
          {kept.map((name) => <li key={name}>{name}</li>)}
        </ul>
      ) : null}
      <div className="region__ways">
        <button type="button" className="region__way" onClick={() => setGone(true)}>Seguir sem o app</button>
        <button type="button" className="region__way" onClick={onHome}>Escolher outro caminho</button>
        <Link href="/me" className="region__way">Abrir o Caderno</Link>
      </div>
      {gone ? <p role="status" className="region__bye">Pode fechar o app quando quiser. O que você guardou continua no Caderno.</p> : null}
    </section>
  );
}

