"use client";

import type { PackMission } from "@evolum/content/domain";
import { Button } from "@evolum/ui/button";
import { Feedback } from "@evolum/ui/feedback";
import { useState } from "react";
import { markMission } from "../../local/attempts";
import type { MissionStatus } from "../../local/profile-db";
import { OutsideIcon } from "../lesson/lesson-end";

const REPLIES: Record<MissionStatus, string> = {
  fiz: "Que bom que você fez.",
  tentei: "Que bom que você tentou. Tentar já conta.",
  nao_deu: "Tudo bem. A missão continua aqui quando quiser.",
};

/**
 * Missão do Dia (RF-15): what, when and how long, with the no-cost variant just below and the same prominence (I21).
 * [Fiz] [Tentei] [Não deu desta vez]: nothing recorded but the mission status (CA3, I48), no loss, no guilt (CA2). The person may also mark it later.
 */
export function MissionView({
  profileId,
  path,
  dayNumber,
  mission,
  onNext,
}: {
  profileId: string;
  path: string;
  dayNumber: number;
  mission: PackMission;
  onNext: () => void;
}) {
  const [status, setStatus] = useState<MissionStatus | null>(null);
  const details = [mission.when, mission.duration_minutes ? `Leva uns ${mission.duration_minutes} minutos.` : null].filter(Boolean).join(" · ");

  const mark = async (choice: MissionStatus) => {
    setStatus(choice);
    await markMission(profileId, mission.code, path, dayNumber, choice);
  };

  return (
    <div className="mission-view flex flex-col gap-5">
      <h2 className="text-2xl font-semibold">Missão do Dia</h2>
      <div className="mission-view__ways">
        <section className="lesson-mission">
          <p className="lesson-mission__tag text-lg">
            <OutsideIcon />
            Fora da tela
          </p>
          <p className="text-xl">{mission.main.text}</p>
          {details ? <p className="text-lg">{details}</p> : null}
        </section>
        <section className="lesson-mission">
          <p className="lesson-mission__tag text-lg">Sem gastar e sem sair de casa</p>
          <p className="text-xl">{mission.variants.no_cost.text}</p>
        </section>
      </div>
      {status ? (
        <Feedback kind="info" title={REPLIES[status]} />
      ) : (
        <div role="group" aria-label="Como foi a missão?" className="mission-view__marks flex flex-col gap-3">
          <p className="text-lg">Quando fizer, conte aqui. Pode ser depois.</p>
          <Button variant="secondary" fullWidth onClick={() => void mark("fiz")}>
            Fiz
          </Button>
          <Button variant="secondary" fullWidth onClick={() => void mark("tentei")}>
            Tentei
          </Button>
          <Button variant="secondary" fullWidth onClick={() => void mark("nao_deu")}>
            Não deu desta vez
          </Button>
        </div>
      )}
      <Button fullWidth onClick={onNext}>
        {status ? "Continuar" : "Marcar depois"}
      </Button>
    </div>
  );
}
