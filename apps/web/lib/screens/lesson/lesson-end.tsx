"use client";

import { Button, buttonClassName } from "@evolum/ui/button";
import Link from "next/link";
import { useState } from "react";
import "./lesson.css";

/** "Você praticou: …" with the competency names, never a number (RF-54, I48). */
export function Practiced({ practiced }: { practiced: readonly string[] }) {
  return practiced.length > 0 ? <p className="text-xl">Você praticou: {practiced.join(", ")}.</p> : null;
}

/** A door open to the street: the Mission happens off the screen. */
export function OutsideIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 21h16M6 21V4h9v17M15 6l4 2v13M11 12.5h.01" />
    </svg>
  );
}

/**
 * Fim natural (RF-54, replaces RF-14; "Você voltou para Casa", proposta de 12/12/2026): a calm light, what was practiced, and the Mission in the spotlight as the next
 * thing to do, off the screen. No XP, no daily cap (CA1, I48), and nothing starts by itself (CA2).
 * TODO: new Leaves and the Discovery of the Day (RF-43), and the Treasure (RF-45), with the content half of J6.
 */
export function LessonEnd({ practiced, mission, onMission }: { practiced: readonly string[]; mission: string; onMission: () => void }) {
  const [closed, setClosed] = useState(false);
  return (
    <div className="lesson-end flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="lesson-end__light shrink-0" />
        <h2 className="text-2xl font-semibold">Você voltou para Casa</h2>
      </div>
      <Practiced practiced={practiced} />
      <section className="lesson-mission">
        <p className="lesson-mission__tag text-lg">
          <OutsideIcon />
          Missão do Dia
        </p>
        <h3 className="text-xl font-semibold leading-snug">Agora, fora da tela</h3>
        <p className="text-xl">{mission}</p>
        <Button fullWidth onClick={onMission}>
          Ver a missão
        </Button>
      </section>
      <Link href="/learn" className={buttonClassName("secondary", true)}>
        Voltar para casa
      </Link>
      {/* Proposta 10: "Encerrar por hoje" is a visible way out, never a loss (no streak, no "volte amanhã"). */}
      <Button variant="secondary" fullWidth onClick={() => setClosed(true)}>
        Encerrar por hoje
      </Button>
      {closed ? (
        <p role="status" className="text-lg">
          Por hoje, a travessia para aqui. O que você praticou fica na sua Árvore. Até a próxima.
        </p>
      ) : (
        <p className="text-lg">Por hoje está bom? Até a próxima.</p>
      )}
    </div>
  );
}
