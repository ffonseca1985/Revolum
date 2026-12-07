"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { learnerOverview, type DayOverview } from "../../local/day-states";
import { activePathOf, useActiveProfile } from "../../local/use-active-profile";
import { loadPath, loadPublishedDays } from "../../packs/pack-client";
import { dayHref } from "../../path/days";

const AXES: Record<string, string> = {
  M: "Mente e números",
  $: "Dinheiro e proteção",
  E: "Emoções e comunicação",
  C: "Corpo e saúde",
  A: "Comida acessível",
  D: "Direitos e acessos",
};

const STATE_LABEL = { not_started: "Não iniciado", in_progress: "Em andamento", done: "Concluído" } as const;

interface ActiveTrilha {
  readonly title: string;
  readonly dayNumbers: readonly number[];
  readonly days: readonly DayOverview[];
}

/**
 * Aprender (RF-09): every Day of the Trilha ativa in order, with title, axes and state. Every Day opens (I1). The
 * Trilha comes from the profile (RN-111) and its Days from the manifest; until J6 this list is the whole tab.
 */
export function LearnList() {
  const active = useActiveProfile();
  const profileId = active.status === "ready" ? (active.profile?.profile_id ?? null) : undefined;
  const activePath = activePathOf(active);
  const [trilha, setTrilha] = useState<ActiveTrilha | null>(null);

  useEffect(() => {
    if (profileId === undefined || activePath === null) return;
    let alive = true;
    void (async () => {
      const [path, published] = await Promise.all([loadPath(activePath), loadPublishedDays(activePath)]);
      const overview = await learnerOverview(profileId, published);
      const dayNumbers = Array.from({ length: path?.day_count ?? 0 }, (_, index) => index + 1);
      if (alive) setTrilha({ title: path?.title ?? "", dayNumbers, days: overview.days });
    })();
    return () => {
      alive = false;
    };
  }, [profileId, activePath]);

  if (trilha === null) return null;
  if (trilha.dayNumbers.length === 0) {
    return <p className="text-lg">Os Dias aparecem aqui quando o app se conectar pela primeira vez.</p>;
  }
  const days = trilha.days;
  return (
    <>
      {trilha.title ? <p className="text-lg">Trilha {trilha.title}. Todos os Dias abrem, na ordem que você quiser.</p> : null}
      <ol className="flex flex-col gap-2">
      {trilha.dayNumbers.map((day) => {
        const published = days.find((d) => d.dayNumber === day && d.pack);
        const pack = published?.pack;
        // R2-I2: a Day with a warning never looks pending.
        const state = pack?.lesson?.content_warning && published?.state !== "done" ? "Pode fazer quando quiser" : published ? STATE_LABEL[published.state] : "Em breve";
        return (
          <li key={day}>
            <Link
              href={dayHref(day)}
              className="flex min-h-touch flex-col rounded-xl border border-line/40 bg-surface px-4 py-3 text-lg hover:bg-primary-soft"
            >
              <span className="flex items-center justify-between gap-3">
                <span className="font-semibold">
                  Dia {day}
                  {pack ? `: ${pack.title}` : ""}
                </span>
                <span className="text-base text-muted">{state}</span>
              </span>
              {pack && pack.axes.length > 0 ? <span className="text-base text-muted">{pack.axes.map((axis) => AXES[axis] ?? axis).join(", ")}</span> : null}
              {pack?.kind === "rest" ? <span className="text-base text-muted">Dia de pausa</span> : null}
            </Link>
          </li>
        );
      })}
      </ol>
    </>
  );
}
