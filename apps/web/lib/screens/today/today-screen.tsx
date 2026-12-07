"use client";

import { buttonClassName } from "@evolum/ui/button";
import { Card } from "@evolum/ui/card";
import { SkyHero } from "@evolum/ui/sky-hero";
import Link from "next/link";
import { useEffect, useState } from "react";
import { learnerOverview, type LearnerOverview } from "../../local/day-states";
import { activePathOf, useActiveProfile } from "../../local/use-active-profile";
import { loadPublishedDays } from "../../packs/pack-client";
import { dayHref } from "../../path/days";

/**
 * Hoje (RF-08): neutral greeting, one big button to the suggested Day of the Trilha ativa (RN-26, RF-58), the Mission in progress.
 * Never XP (I48), lost days, delay or countdown (CA1, CA2).
 */
export function TodayScreen() {
  const active = useActiveProfile();
  const profileId = active.status === "ready" ? (active.profile?.profile_id ?? null) : undefined;
  const activePath = activePathOf(active);
  const [overview, setOverview] = useState<LearnerOverview | null>(null);

  useEffect(() => {
    if (profileId === undefined || activePath === null) return;
    let alive = true;
    void (async () => {
      const result = await learnerOverview(profileId, await loadPublishedDays(activePath));
      if (alive) setOverview(result);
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

  return (
    <>
      <SkyHero>
        <h1 className="text-3xl font-semibold">Olá!</h1>
        {overview === null ? null : suggested ? (
          <Link href={dayHref(suggested.dayNumber)} className={`${buttonClassName("primary", true)} ev-raised`}>
            {suggested.state === "in_progress" ? "Continuar" : "Ir para"} o Dia {suggested.dayNumber}
            {suggested.pack ? `: ${suggested.pack.title}` : ""}
          </Link>
        ) : overview.days.length === 0 ? (
          <section className="flex flex-col gap-2">
            <h2 className="text-xl font-semibold leading-snug">Os Dias estão sendo preparados</h2>
            <p className="text-lg">Quando o primeiro Dia ficar pronto, ele aparece aqui.</p>
          </section>
        ) : (
          <section className="flex flex-col gap-2">
            <h2 className="text-xl font-semibold leading-snug">Você fez todos os Dias publicados</h2>
            <p className="text-lg">Novos Dias aparecem aqui quando ficarem prontos. Enquanto isso, você pode praticar na sua árvore.</p>
          </section>
        )}
      </SkyHero>
      {pending && pendingText ? (
        <Card title="Missão em andamento" className="ev-glass">
          <p className="text-lg">{pendingText}</p>
          <Link href={dayHref(pending[1].day_number)} className="text-lg text-primary underline underline-offset-4">
            Contar como foi
          </Link>
        </Card>
      ) : null}
      <Card title="Seu ritmo" className="ev-glass">
        <p className="text-lg">Aqui você vai ver em quantos dias praticou nesta semana.</p>
      </Card>
    </>
  );
}
