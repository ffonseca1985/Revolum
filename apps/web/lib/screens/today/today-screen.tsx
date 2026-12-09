"use client";

import type { ManifestPath } from "@evolum/content/domain";
import Link from "next/link";
import { useEffect, useState } from "react";
import { learnerOverview, type LearnerOverview } from "../../local/day-states";
import { activePathOf, useActiveProfile } from "../../local/use-active-profile";
import { loadPath, loadPublishedDays } from "../../packs/pack-client";
import { dayHref } from "../../path/days";
import { PathSymbolIcon } from "../map/path-symbols";
import { PlanetBackdrop } from "../planet/planet-backdrop";
import { JourneyCard, WorldScene } from "../world/world";
import "./today.css";

/**
 * Hoje (RF-08), at dawn on the planet (opção B de 09/12/2026): neutral greeting, one big button to the suggested Day of
 * the Trilha ativa (RN-26, RF-58), the Mission in progress and the journey in Paradas. Never XP (I48), lost days, delay
 * or countdown (CA1, CA2).
 */
export function TodayScreen() {
  const active = useActiveProfile();
  const profileId = active.status === "ready" ? (active.profile?.profile_id ?? null) : undefined;
  const activePath = activePathOf(active);
  const [overview, setOverview] = useState<LearnerOverview | null>(null);
  const [path, setPath] = useState<ManifestPath | null>(null);

  useEffect(() => {
    if (profileId === undefined || activePath === null) return;
    let alive = true;
    void (async () => {
      const [result, entry] = await Promise.all([loadPublishedDays(activePath).then((days) => learnerOverview(profileId, days)), loadPath(activePath)]);
      if (alive) {
        setOverview(result);
        setPath(entry);
      }
    })();
    return () => {
      alive = false;
    };
  }, [profileId, activePath]);

  const suggested = overview?.days.find((d) => d.dayNumber === overview.suggested);
  // RF-58: Hoje only suggests and reminds what belongs to the Trilha ativa; a Mission of another Trilha stays kept.
  const missions = overview?.progress ? Object.entries(overview.progress.missions).filter(([, mark]) => mark.path === activePath) : [];
  const pending = missions.filter(([, mark]) => mark.status === null || mark.status === "nao_deu").sort(([, a], [, b]) => b.day_number - a.day_number)[0];
  const pendingText = pending ? overview?.days.find((d) => d.dayNumber === pending[1].day_number)?.pack?.mission.main.text : undefined;
  const journey = path && overview ? { title: path.title, done: overview.days.filter((d) => d.state === "done").length, total: path.day_count } : null;

  return (
    <WorldScene sky="dawn" current="/today" backdrop={<PlanetBackdrop />}>
      <div className="today-world">
        <section className="world-card today-card" aria-labelledby="today-title">
          <span className="world-kicker world-kicker--gold">Hoje</span>
          <h1 id="today-title" className="today-card__title">
            Olá!{suggested ? <span className="today-card__sub"> O caminho de hoje já está aceso.</span> : null}
          </h1>
          {overview === null ? null : suggested ? (
            <>
              {path ? (
                <div className="today-card__stop">
                  <span className="today-card__symbol" style={{ background: path.color }}>
                    <PathSymbolIcon symbol={path.symbol} color="#ffffff" glow={path.color} size={30} />
                  </span>
                  <span className="today-card__stop-text">
                    <span className="world-kicker world-kicker--blue">Próxima parada</span>
                    <strong>{path.title}</strong>
                  </span>
                </div>
              ) : null}
              <Link href={dayHref(suggested.dayNumber)} className="today-card__go">
                {suggested.state === "in_progress" ? "Continuar" : "Ir para"} o Dia {suggested.dayNumber}
                {suggested.pack ? `: ${suggested.pack.title}` : ""}
              </Link>
            </>
          ) : overview.days.length === 0 ? (
            <>
              <h2 className="today-card__h2">Os Dias estão sendo preparados</h2>
              <p>Quando o primeiro Dia ficar pronto, ele aparece aqui.</p>
            </>
          ) : (
            <>
              <h2 className="today-card__h2">Você fez todos os Dias publicados</h2>
              <p>Novos Dias aparecem aqui quando ficarem prontos. Enquanto isso, você pode praticar na sua árvore.</p>
            </>
          )}
        </section>

        <div className="today-world__row">
          {pending && pendingText ? (
            <section className="world-card today-mission" aria-labelledby="today-mission">
              <h2 id="today-mission" className="world-kicker">
                Missão em andamento
              </h2>
              <p className="today-mission__text">{pendingText}</p>
              <Link href={dayHref(pending[1].day_number)} className="today-mission__link">
                Contar como foi
              </Link>
            </section>
          ) : (
            <span />
          )}
          {journey ? <JourneyCard journey={journey} /> : null}
        </div>
      </div>
    </WorldScene>
  );
}
