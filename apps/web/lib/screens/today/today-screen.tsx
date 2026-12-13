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
import { buttonClassName } from "@evolum/ui/button";
import { SageArt, YouArt } from "../lesson/talk-art";
import "../lesson/talk.css";
import { WorldScene } from "../world/world";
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

  const purpose = suggested?.pack?.lesson?.purpose;
  const go = suggested ? `${suggested.state === "in_progress" ? "Continuar" : "Ir para"} o Dia ${suggested.dayNumber}${suggested.pack ? `: ${suggested.pack.title}` : ""}` : null;
  return (
    <WorldScene sky="dawn" current="/today" backdrop={<PlanetBackdrop />}>
      {/* Hoje sem cards (fundador, 12/12/2026: "quero algo vivo"): the Mestre waits on the planet and talks; the
          choices are the person's replies. Same facts as before: the suggested Day, the Mission in progress (RF-58). */}
      <div className="today-live">
        <div className="today-live__sage" aria-hidden="true">
          <SageArt />
          <span className="talk__name">Mestre</span>
        </div>
        <section className="today-live__talk" aria-labelledby="today-title">
          <div className="today-live__line" style={{ animationDelay: ".2s" }}>
            <h1 id="today-title" className="today-live__hello">
              Olá!{suggested ? <span className="today-live__sub"> O caminho de hoje já está aceso.</span> : null}
            </h1>
          </div>
          {overview === null ? null : suggested ? (
            <>
              <p className="today-live__line" style={{ animationDelay: ".9s" }}>
                {path ? (
                  <span className="today-live__place" style={{ background: path.color }}>
                    <PathSymbolIcon symbol={path.symbol} color="#ffffff" glow={path.color} size={22} />
                  </span>
                ) : null}
                Hoje, em <strong>{path?.title ?? "seu caminho"}</strong>: Dia {suggested.dayNumber}
                {suggested.pack ? `, ${suggested.pack.title}` : ""}.
              </p>
              {purpose ? (
                <p className="today-live__line" style={{ animationDelay: "1.6s" }}>
                  {purpose}
                </p>
              ) : null}
            </>
          ) : overview.days.length === 0 ? (
            <p className="today-live__line" style={{ animationDelay: ".9s" }}>
              Os Dias estão sendo preparados. Quando o primeiro ficar pronto, eu te chamo aqui.
            </p>
          ) : (
            <p className="today-live__line" style={{ animationDelay: ".9s" }}>
              Você terminou os Dias abertos deste caminho. Pode escolher outro caminho no mapa, praticar na sua árvore ou contar como foi a Missão.
            </p>
          )}
          {pending && pendingText ? (
            <p className="today-live__line today-live__line--mission" style={{ animationDelay: "2.3s" }}>
              E a sua Missão: {pendingText} Já deu para fazer?
            </p>
          ) : null}
        </section>
        {overview !== null ? (
          <div className="today-live__you">
            <div className="today-live__replies">
              <span className="talk__kicker talk__kicker--you">Você responde</span>
              {suggested && go ? (
                <Link href={dayHref(suggested.dayNumber)} className={buttonClassName("primary", true)}>
                  {go}
                </Link>
              ) : null}
              {pending && pendingText ? (
                <Link href={dayHref(pending[1].day_number)} className={buttonClassName("secondary", true)}>
                  Contar como foi a Missão
                </Link>
              ) : null}
              <Link href="/learn" className={buttonClassName("secondary", true)}>
                {suggested ? "Prefiro andar pelo mapa" : "Escolher outro caminho"}
              </Link>
              {suggested ? null : (
                <Link href="/tree" className={buttonClassName("secondary", true)}>
                  Praticar na minha árvore
                </Link>
              )}
            </div>
            <span className="today-live__traveler" aria-hidden="true">
              <YouArt />
            </span>
          </div>
        ) : null}
        {journey ? <p className="sr-only">{`${journey.title}: ${journey.done} de ${journey.total} paradas feitas.`}</p> : null}
      </div>
    </WorldScene>
  );
}
