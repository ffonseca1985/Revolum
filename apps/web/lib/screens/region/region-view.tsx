"use client";

import Link from "next/link";
import { useState } from "react";
import type { MapRegion, MapStop } from "@evolum/economy/domain";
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
  const soonCount = stops.filter((s) => isComingSoon(s, label?.days[s.day])).length;
  const left = stops.filter((s) => s.state !== "done").length;
  const open = left - soonCount;
  const suggested = stops.find((s) => s.suggested);
  const next = suggested ?? stops.find((s) => s.state !== "done" && !isComingSoon(s, label?.days[s.day]));
  const finished = left === 0;
  const market = /renovar|dinheiro|feira/i.test(region.path);
  // Tocar numa porta leva o viajante até ela e mostra "Entrar" (RF-61 §5.3, toque e ação 1). Memory only.
  const [at, setAt] = useState<number | null>(null);
  const [closed, setClosed] = useState(false);
  const titleOf = (day: number) => stopTitle(label?.days[day]);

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
          <button type="button" className="region__back" onClick={onHome}>
            ‹ Casa
          </button>
          <span className="world-kicker world-kicker--blue">Você chegou · {title}</span>
          <h1 className="region__title">{destination || title}</h1>
          {open > 0 ? (
            <p className="region__left" data-remaining={open}>
              Faltam {open} {open === 1 ? "parada" : "paradas"} para o fim deste caminho.
            </p>
          ) : soonCount > 0 ? (
            <p className="region__left">Você fez todas as paradas abertas deste caminho. As outras estão sendo preparadas.</p>
          ) : null}
        </header>

        {/* A praça: "Você está aqui" and the one arrow of the whole Mapa (CA8), only where there is a suggested door. */}
        <section className="world-card region__square" aria-labelledby="region-square">
          <h2 id="region-square" className="region__plaza">
            <span className="region__here" aria-hidden="true">
              <PersonReal look={TRAVELER} />
            </span>
            Você está aqui · Praça
          </h2>
          {suggested ? (
            <p className="region__suggest" data-arrow="">
              <span className="region__arrow" aria-hidden="true">
                ➜
              </span>
              Caminho sugerido: <strong>{titleOf(suggested.day)}</strong>
            </p>
          ) : (
            <p className="region__suggest">Escolha qualquer porta aberta da rua.</p>
          )}
        </section>

        {region.segments.map((segment, index) => {
          const place = label?.segments[segment.id];
          return (
            <section key={segment.id} className="world-card region__phase" aria-labelledby={`fase-${segment.id}`}>
              <h2 id={`fase-${segment.id}`} className="region__phase-title">
                <span className="world-kicker">{ordinal(index)} fase</span> {place ?? "A rua continua"}
              </h2>
              <ol className="region__stops">
                {segment.stops.map((stop) => (
                  <Door key={stop.day} stop={stop} labels={labels} path={region.path} here={at === stop.day} onWalk={setAt} onOpen={onOpenStop} />
                ))}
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

        {finished ? <Graduation region={region} labels={labels} title={title} onHome={onHome} /> : null}

        {closed ? (
          <section role="status" className="world-card region__closed">
            <h2 className="region__plaza">Por hoje, a travessia para aqui</h2>
            <p>O que você praticou fica na sua Árvore, e as ferramentas ficam no Caderno. Quando quiser, a rua continua no mesmo lugar.</p>
          </section>
        ) : null}

        <div className="region__actions" hidden={finished}>
          {next ? (
            <button type="button" className="region__go" onClick={() => onOpenStop(next.day)}>
              {label?.symbol ? <PathSymbolIcon symbol={label.symbol} color="#ffffff" glow={label.color} size={22} /> : null}
              Continuar: {titleOf(next.day)}
            </button>
          ) : null}
          <button type="button" className="region__home" onClick={onHome}>
            Voltar para casa
          </button>
          <button type="button" className="region__home" onClick={() => setClosed(true)}>
            Encerrar por hoje
          </button>
        </div>
      </div>
    </div>
  );
}

const ORDINALS = ["Primeira", "Segunda", "Terceira", "Quarta", "Quinta", "Sexta", "Sétima", "Oitava", "Nona", "Décima"] as const;
/** Ordinals in words (CA10: no digit outside data-remaining). */
const ordinal = (index: number) => ORDINALS[index] ?? "Outra";

/**
 * A door of the street (R-1, RF-61): its plate shows the Day's own title and its state in words and shape, never the
 * Day number (CA10, I5) nor a religious source (I62). First touch walks the traveler there and shows "Entrar".
 */
function Door({ stop, labels, path, here, onWalk, onOpen }: { stop: MapStop; labels: MapLabels; path: string; here: boolean; onWalk: (day: number) => void; onOpen: (day: number) => void }) {
  const day = labels.paths[path]?.days[stop.day];
  const soon = isComingSoon(stop, day);
  const state = stopStateText(stop, day);
  const name = stopTitle(day);
  return (
    <li className="region__stop" data-day={stop.day} data-state={stop.state} data-soon={soon || undefined} data-boss={stop.boss || undefined} data-suggested={stop.suggested || undefined} data-here={here || undefined}>
      <button type="button" className="region__stop-btn" aria-expanded={soon ? undefined : here} aria-disabled={soon || undefined} onClick={() => !soon && onWalk(stop.day)}>
        <span className="region__stone" aria-hidden="true">
          {stop.boss ? "◇" : soon ? "…" : MARK[stop.state]}
        </span>
        <span className="region__stop-text">
          <span className="region__stop-title">{stop.boss ? `Guardião · ${name}` : name}</span>
          <span className="region__stop-state">{state}</span>
        </span>
        {stop.suggested ? <span className="region__sug">Sugerida</span> : null}
      </button>
      {here && !soon ? (
        <button type="button" className="region__enter" onClick={() => onOpen(stop.day)}>
          Entrar
        </button>
      ) : null}
    </li>
  );
}

/**
 * Formatura (RF-62 §5.4; I4, RN-175): what was kept, the arcs of the phases, and three equal ways out. Leaving the app
 * is a good ending, not a loss. Nothing is stored or sent.
 */
function Graduation({ region, labels, title, onHome }: { region: MapRegion; labels: MapLabels; title: string; onHome: () => void }) {
  const [gone, setGone] = useState(false);
  const kept = region.segments.flatMap((s) => (s.treasure?.kept ? [treasureName(labels, s.treasure.id)] : []));
  const arcs = region.segments.map((s) => labels.paths[region.path]?.segments[s.id]).filter((t): t is string => Boolean(t));
  return (
    <section className="world-card region__graduation" aria-labelledby="region-graduation">
      <h2 id="region-graduation" className="region__plaza">
        Você terminou {title}. Estas ferramentas ficam com você:
      </h2>
      {kept.length > 0 ? (
        <ul className="region__kept">
          {kept.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      ) : null}
      {arcs.length > 1 ? <p className="region__arcs">{arcs.join(" → ")}</p> : null}
      <div className="region__ways">
        <button type="button" className="region__way" onClick={() => setGone(true)}>
          Seguir sem o app
        </button>
        <button type="button" className="region__way" onClick={onHome}>
          Escolher outro caminho
        </button>
        <Link href="/me" className="region__way">
          Abrir o Caderno
        </Link>
      </div>
      {gone ? (
        <p role="status" className="region__bye">
          Pode fechar o app quando quiser. O que você guardou continua no Caderno.
        </p>
      ) : null}
    </section>
  );
}
