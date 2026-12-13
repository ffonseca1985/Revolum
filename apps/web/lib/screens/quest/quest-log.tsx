"use client";

import type { MapRegion, MapStop } from "@evolum/economy/domain";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { type MapLabels, stopTitle, treasureName } from "../map/labels";
import "./quest-log.css";

/**
 * "O que fazer agora" (pedido do fundador, 12/12/2026: "nem eu sei o que eu tenho que fazer"). A guide over the
 * planet: the one next step with a button that goes there, how the game works in three lines, and each caminho with
 * its state in words, its next Parada and the Tesouro of its Guardião. No counts here: "faltam N" stays in the vista
 * da Região (DF-1, RN-175); no points, no streak, nothing that regresses (I5). Memory only; nothing is stored.
 */
export interface QuestLogProps {
  readonly regions: readonly MapRegion[];
  readonly labels: MapLabels;
  readonly activePath: string | null;
  readonly onOpenStop: (path: string, day: number) => void;
  readonly onOpenRegion: (path: string) => void;
  /** Open on arrival when the person has no fact yet: the first visit should not be a puzzle. */
  readonly startOpen: boolean;
}

interface Next {
  readonly stop: MapStop;
  readonly title: string;
  readonly treasure: string | null;
}

function nextOf(region: MapRegion, labels: MapLabels): Next | null {
  const stops = region.segments.flatMap((s) => s.stops);
  const stop = stops.find((s) => s.suggested) ?? stops.find((s) => s.state !== "done");
  if (!stop) return null;
  const segment = region.segments.find((s) => s.stops.includes(stop));
  const treasure = segment?.treasure && !segment.treasure.kept ? treasureName(labels, segment.treasure.id) : null;
  return { stop, title: stopTitle(labels.paths[region.path]?.days[stop.day]), treasure };
}

function stateWords(region: MapRegion): string {
  const stops = region.segments.flatMap((s) => s.stops);
  if (stops.length > 0 && stops.every((s) => s.state === "done")) return "Terminado";
  if (stops.some((s) => s.state !== "new")) return "Em andamento";
  return "Ainda não começou";
}

export function QuestLog({ regions, labels, activePath, onOpenStop, onOpenRegion, startOpen }: QuestLogProps) {
  const [open, setOpen] = useState(startOpen);
  const panel = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const main = regions.find((r) => r.path === activePath) ?? regions.find((r) => nextOf(r, labels)) ?? regions[0];
  const mainNext = main ? nextOf(main, labels) : null;
  const mainTitle = main ? labels.paths[main.path]?.title || "Seu caminho" : "";

  useEffect(() => {
    if (!open) return;
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="quest" data-open={open || undefined}>
      <button type="button" className="quest__toggle" aria-expanded={open} aria-controls={titleId} onClick={() => setOpen((o) => !o)}>
        <span aria-hidden="true" className="quest__icon">🧭</span>
        {open ? "Fechar o roteiro" : "O que fazer agora"}
      </button>

      {open ? (
        <div ref={panel} className="quest__panel" role="region" aria-labelledby={titleId} tabIndex={-1}>
          <h2 id={titleId} className="quest__title">O que fazer agora</h2>

          {main && mainNext ? (
            <section className="quest__next">
              <span className="quest__kicker">Seu próximo passo · {mainTitle}</span>
              <p className="quest__step">
                Dia {mainNext.stop.day}: {mainNext.title}
              </p>
              <p className="quest__hint">Leva poucos minutos. Você também pode andar até a porta acesa no planeta.</p>
              <button type="button" className="quest__go" onClick={() => onOpenStop(main.path, mainNext.stop.day)}>
                Ir agora
              </button>
            </section>
          ) : (
            <section className="quest__next">
              <span className="quest__kicker">Tudo feito por aqui</span>
              <p className="quest__step">Você terminou os caminhos abertos. Pode escolher outro ou seguir a vida com o que guardou.</p>
            </section>
          )}

          <section aria-labelledby={`${titleId}-how`}>
            <h3 id={`${titleId}-how`} className="quest__sub">Como funciona</h3>
            <ol className="quest__how">
              <li><strong>Ande</strong> pelo planeta com as setas ou tocando num lugar. Cada casa com porta é um caminho.</li>
              <li><strong>Entre</strong> numa porta e faça uma parada: uma situação da vida, com um sábio que ajuda.</li>
              <li><strong>Enfrente o Guardião</strong> no fim de cada fase. Passando, você guarda uma ferramenta no Caderno.</li>
              <li><strong>Leve para a vida</strong>: a Missão é fazer fora da tela. Sua Árvore cresce com o que você pratica.</li>
            </ol>
            <Link href="/travessia" className="quest__region">
              Rever a travessia do começo
            </Link>
          </section>

          <section aria-labelledby={`${titleId}-paths`}>
            <h3 id={`${titleId}-paths`} className="quest__sub">Seus caminhos</h3>
            <ul className="quest__paths">
              {regions.map((region) => {
                const label = labels.paths[region.path];
                const next = nextOf(region, labels);
                const state = stateWords(region);
                return (
                  <li key={region.path} className="quest__path" data-state={state} style={{ ["--path" as string]: label?.color || "#1f5f3f" }}>
                    <div className="quest__path-head">
                      <strong>{label?.title || "Região"}</strong>
                      <span className="quest__badge">{state}</span>
                    </div>
                    {next ? (
                      <p className="quest__line">
                        Próxima parada: Dia {next.stop.day}, {next.title}
                        {next.stop.boss ? " (o Guardião)" : ""}
                      </p>
                    ) : (
                      <p className="quest__line">As ferramentas deste caminho já estão com você.</p>
                    )}
                    {next?.treasure ? <p className="quest__line quest__line--gold">O Guardião desta fase guarda: {next.treasure}</p> : null}
                    <button type="button" className="quest__region" onClick={() => onOpenRegion(region.path)}>
                      Ver o caminho
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      ) : null}
    </div>
  );
}
