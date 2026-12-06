"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { learnerOverview, type DayOverview } from "../../local/day-states";
import { useActiveProfile } from "../../local/use-active-profile";
import { loadPublishedDays } from "../../packs/pack-client";
import { dayHref, PATH_DAYS } from "../../path/days";

const AXES: Record<string, string> = {
  M: "Mente e números",
  $: "Dinheiro e proteção",
  E: "Emoções e comunicação",
  C: "Corpo e saúde",
  A: "Comida acessível",
  D: "Direitos e acessos",
};

const STATE_LABEL = { not_started: "Não iniciado", in_progress: "Em andamento", done: "Concluído" } as const;

/** Aprender (RF-09): every Day in order, with title, axes and state. Every Day opens (I1). */
export function LearnList() {
  const active = useActiveProfile();
  const profileId = active.status === "ready" ? (active.profile?.profile_id ?? null) : undefined;
  const [days, setDays] = useState<readonly DayOverview[]>([]);

  useEffect(() => {
    if (profileId === undefined) return;
    let alive = true;
    void (async () => {
      const overview = await learnerOverview(profileId, await loadPublishedDays());
      if (alive) setDays(overview.days);
    })();
    return () => {
      alive = false;
    };
  }, [profileId]);

  return (
    <ol className="flex flex-col gap-2">
      {PATH_DAYS.map((day) => {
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
  );
}
