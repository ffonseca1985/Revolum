"use client";

import type { LessonPack } from "@evolum/content/domain";
import { recordFirstAnswer, type LessonVariant } from "@evolum/learning/domain";
import { Button } from "@evolum/ui/button";
import { useMemo, useState } from "react";
import { completeLesson, startLessonAttempt, type LessonOutcome } from "../../local/attempts";
import { writeResume, type FirstAnswer, type LessonResume } from "../../local/profile-db";
import { DayGuideLines } from "../guide/lazy-guide-lines";
import { DiscernmentView } from "./discernment-view";
import { ItemView } from "./item-view";
import { GlowCard, LessonPhases } from "./lesson-chrome";
import { DesertMoment } from "./desert-moment";
import { guideLinesTime } from "./follow";
import { MestreTalk, type MestreLine } from "./mestre-talk";
import { MicrolessonScreen } from "./microlesson-screen";
import { lessonSteps, toPlayable, type PlayableItem } from "./playable";

/** "a, b e c" in Portuguese. */
const listOf = (items: readonly string[]) => (items.length <= 1 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} e ${items[items.length - 1]}`);

/** The steps as phases of the game: understand, practice, review. Names only, never a score. */
const PHASES = { screen: "Entender", item: "Praticar", review: "Revisar" } as const;

export interface LessonPlayerProps {
  readonly profileId: string;
  readonly pack: LessonPack;
  readonly contentHash: string;
  /** Where the person stopped (RF-10 CA4); ignored if the pack changed since. */
  readonly resume: LessonResume | undefined;
  readonly onComplete: (outcome: LessonOutcome) => void;
}

/**
 * The lesson core (RF-10): "para que serve" → Microlesson → Prática → Revisão → end. Progress in steps, never in
 * time (I27). Every step is saved, so closing the app and coming back returns to the same item.
 */
export function LessonPlayer({ profileId, pack, contentHash, resume: saved, onComplete }: LessonPlayerProps) {
  const [resume, setResume] = useState<LessonResume | null>(saved && saved.content_hash === contentHash ? saved : null);
  const [finishing, setFinishing] = useState(false);
  const [failed, setFailed] = useState(false);
  const lesson = pack.lesson;
  // Passagem pelo deserto (fundador, 13/12/2026): every new task passes through the desert first. Memory only.
  const desert = pack.word?.desert;
  const [crossed, setCrossed] = useState(false);
  const steps = useMemo(() => (resume ? lessonSteps(pack, resume.variant, resume.review !== null) : []), [pack, resume]);

  if (!lesson) return null;

  const save = (next: LessonResume) => {
    setResume(next);
    void writeResume(profileId, next);
  };

  /** A conversa viva (09/12/2026): every Trilha speaks through the wise neighbor, the voice of the app (no historical character). */
  const narrated = true;

  const start = async (variant: LessonVariant) => save(await startLessonAttempt(profileId, pack, contentHash, variant));

  if (!resume && desert && !crossed) {
    return <DesertMoment desert={desert} seed={pack.day_number * 7 + pack.path.length} onDone={() => setCrossed(true)} />;
  }

  if (!resume) {
    // O Mestre sugere a lição (fundador, 12/12/2026): what we learn today, what for, what you will have practiced, and
    // that the Bible closes it. The choices are the person's replies inside the conversation.
    const practiced = pack.competencies.map((c) => c.label);
    const opening: MestreLine[] = [
      { text: `Que bom te ver. Hoje eu quero te ensinar uma coisa: ${pack.title}.` },
      { text: lesson.purpose },
      ...(practiced.length > 0 ? [{ text: `No fim, você vai ter praticado ${listOf(practiced)}.` }] : []),
      ...(pack.word ? [{ text: "E, no fim, eu te mostro o que a Bíblia manda sobre isso." }] : []),
      { text: "Vamos?" },
    ];
    return (
      <div className="lesson-opening flex flex-col gap-5">
        <DayGuideLines pack={pack} />
        <MestreTalk lines={opening} label="O Mestre apresenta a lição" startAt={guideLinesTime(pack.guide_lines?.length ?? 0)}>
          <Button fullWidth onClick={() => void start("full")}>
            Começar a lição
          </Button>
          <Button variant="secondary" fullWidth onClick={() => void start("short")}>
            Versão de 3 minutos
          </Button>
        </MestreTalk>
      </div>
    );
  }

  const finish = async (current: LessonResume) => {
    setFinishing(true);
    try {
      onComplete(await completeLesson(profileId, pack, current));
    } catch {
      setFailed(true);
      setFinishing(false);
    }
  };

  const next = () => {
    const step = resume.step + 1;
    if (step >= steps.length) void finish(resume);
    else save({ ...resume, step });
  };

  const onFirstAnswer = (answer: FirstAnswer) => save({ ...resume, answers: recordFirstAnswer(resume.answers, answer.slot, answer) });

  if (failed) {
    return (
      <div className="flex flex-col gap-4">
        <p className="text-lg">Não conseguimos guardar neste celular agora. Tente de novo.</p>
        <Button fullWidth onClick={() => void finish(resume)}>
          Tentar de novo
        </Button>
      </div>
    );
  }

  const current = steps[resume.step];
  let body = null;
  if (current?.type === "screen") {
    body = <MicrolessonScreen key={current.screen.id} screen={current.screen} narrated={narrated} onNext={next} />;
  } else if (current) {
    const playable: PlayableItem | null =
      current.type === "item"
        ? toPlayable(current.item, resume.attempt_id, current.item.slot, "core")
        : resume.review
          ? toPlayable({ ...resume.review.source.item, slot: 99 }, resume.attempt_id, 99, "review")
          : null;
    if (!playable) {
      body = (
        <div className="flex flex-col gap-4">
          <p className="text-lg">Este exercício não abriu neste celular. Siga para o próximo.</p>
          <Button fullWidth onClick={next}>
            Seguir
          </Button>
        </div>
      );
    } else if (playable.kind === "discernment") {
      body = (
        <GlowCard>
          <DiscernmentView key={playable.slot} item={playable.item} onNext={next} />
        </GlowCard>
      );
    } else {
      body = (
        <GlowCard key={playable.slot}>
          {playable.purpose === "review" ? <p className="mb-3 text-lg font-semibold text-primary">Revisão: para não esquecer</p> : null}
          <ItemView item={playable} answered={playable.slot in resume.answers} onFirstAnswer={onFirstAnswer} onNext={next} />
        </GlowCard>
      );
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <LessonPhases current={resume.step + 1} total={steps.length} phase={PHASES[current?.type ?? "screen"]} />
      {finishing ? <p role="status">Guardando neste celular…</p> : body}
    </div>
  );
}
