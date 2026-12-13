"use client";

import type { HintStep, LessonPack, TreasurePack } from "@evolum/content/domain";
import { Button, buttonClassName } from "@evolum/ui/button";
import { Card } from "@evolum/ui/card";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { LessonOutcome } from "../../local/attempts";
import type { FirstAnswer, LessonResume } from "../../local/profile-db";
import { loadManifest, loadPack } from "../../packs/pack-client";
import { DayGuideLines } from "../guide/lazy-guide-lines";
import { GlowCard, LessonPhases, Voice } from "../lesson/lesson-chrome";
import { MestreTalk } from "../lesson/mestre-talk";
import { DesertMoment } from "../lesson/desert-moment";
import { guideLinesTime } from "../lesson/follow";
import { OutsideIcon, Practiced } from "../lesson/lesson-end";
import { bossSteps, canAskHint, frameStart, hintsOf, hintText, type BossStep } from "./boss-flow";
import { attemptStore, type BossKit } from "./store";

export interface BossPlayerProps {
  readonly pack: LessonPack;
  readonly contentHash: string;
  readonly kit: BossKit;
  readonly resume: LessonResume | undefined;
  readonly replay: boolean;
  readonly frameOff: boolean;
  readonly onMission: () => void;
}

/** The Tesouro pack (manifest.treasures, same for everybody, no credentials, I11). */
async function loadTreasure(id: string): Promise<TreasurePack | null> {
  const hash = (await loadManifest())?.treasures[id];
  const file = hash ? ((await loadPack(hash)) as unknown as TreasurePack | null) : null;
  return file?.kind === "treasure" ? file : null;
}

/** Renovar a Mente speaks through the wise neighbor (A2), as in the lesson player. */
/** A conversa viva (09/12/2026): every Trilha speaks through the wise neighbor, the voice of the app. */
const narrated = (_pack: LessonPack) => true;

/** Name of the phase on the bar of light, outside the frame: the Aquecimento first, then the lesson's own names. */
function phaseOf(step: BossStep | undefined, start: number | null): string {
  if (start !== null) return "Aquecimento";
  return step?.type === "screen" ? "Entender" : step?.type === "review" ? "Revisar" : "Praticar";
}

const WAITING = "O Guardião espera sem pressa. Seu caminho até aqui está guardado.";

/** Modo calmo (`html[data-calm]`) and prefers-reduced-motion: no animation at all, the final state shown (RNF-18 item 9). */
const stillness = () => document.documentElement.dataset.calm === "true" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * One entrance, by the Web Animations API: opacity and transform only, once, inside the content container (RNF-18
 * items 1 and 2). No requestAnimationFrame. Nothing with the Moldura off (RF-56), in Modo calmo or with reduced motion.
 */
function useEntrance<T extends HTMLElement>(enabled: boolean, key: unknown) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const element = ref.current;
    if (!enabled || !element || stillness()) return;
    const animation = element.animate(
      [
        { opacity: 0, transform: "translateY(12px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 360, easing: "ease-out" },
    );
    return () => animation.cancel();
  }, [enabled, key]);
  return ref;
}

/**
 * Guardião player (RF-44): the lesson player with the moldura de história. Aquecimento → title, opening screens and the
 * Tesouro announced → Microlição → frame Items with the hint in three steps → Fim natural with the Tesouro (RF-45,
 * RF-54 CA3). No timer, lives, energy, score, counter or defeat (I39, I27): the frame shows no step bar either.
 * "Não sei" is always there; "Pular o Guardião" goes back to the Mapa and loses nothing (CA4, CA8). A done Day plays
 * in replay and writes nothing (RF-55, RN-119). With `frameOff` it is a common Parada (RF-56).
 */
export function BossPlayer({ pack, contentHash, kit, resume: saved, replay, frameOff, onMission }: BossPlayerProps) {
  const frame = pack.boss_frame;
  const frameOn = !frameOff;
  const store = useMemo(() => attemptStore(kit, pack, replay), [kit, pack, replay]);
  const [resume, setResume] = useState<LessonResume | null>(!replay && saved && saved.content_hash === contentHash ? saved : null);
  const steps = useMemo(
    () => (resume ? bossSteps(pack, kit.lessonSteps(pack, resume.variant, resume.review !== null), frameOn) : []),
    [pack, kit, resume, frameOn],
  );
  const start = frameStart(steps);
  // RF-44 CA3: coming back to a Guardião left in the middle.
  const [waiting, setWaiting] = useState(() => resume !== null && start !== null && resume.step >= start);
  const [treasure, setTreasure] = useState<TreasurePack | null>(null);
  const [outcome, setOutcome] = useState<LessonOutcome | null>(null);
  // Passagem pelo deserto antes do Guardião (13/12/2026). Memory only.
  const [crossed, setCrossed] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [failed, setFailed] = useState(false);
  const lesson = pack.lesson;

  useEffect(() => {
    if (!frame?.treasure) return;
    let alive = true;
    void loadTreasure(frame.treasure).then((value) => alive && setTreasure(value));
    return () => {
      alive = false;
    };
  }, [frame?.treasure]);

  if (!lesson || !frame) return null;

  if (outcome) return <BossEnd pack={pack} treasure={treasure} practiced={outcome.practiced} replay={replay} animate={frameOn} onMission={onMission} />;

  const save = (next: LessonResume) => {
    setResume(next);
    store.save(next);
  };

  const skip = frameOn ? <SkipLink /> : null;

  if (!resume && pack.word?.desert && !crossed) {
    return <DesertMoment desert={pack.word.desert} seed={pack.day_number * 7 + pack.path.length} onDone={() => setCrossed(true)} />;
  }

  if (!resume) {
    return (
      <div className="flex flex-col gap-5">
        {replay ? <p className="text-lg">Jogar de novo, pelo prazer. Nada do que você fizer agora muda o seu caminho.</p> : null}
        {/* RF-44 CA6, RF-46: the Guia speaks on the start screen, before the Aquecimento and outside the moldura. It
            may present the Guardião, never be it; the frame screens and the Itens show no Guia (lazy, RNF-01). */}
        <DayGuideLines pack={pack} />
        <MestreTalk
          label="O Mestre apresenta o Guardião"
          startAt={guideLinesTime(pack.guide_lines?.length ?? 0)}
          lines={[
            { text: `Hoje é dia de Guardião: ${pack.title}.` },
            { text: lesson.purpose },
            { text: "É um caso diferente, que pede o que você já praticou. Você pode pedir pista ou dizer Não sei. Vamos?" },
          ]}
        >
          <Button fullWidth onClick={() => void store.start("full").then(save)}>
            Começar a lição
          </Button>
          <Button variant="secondary" fullWidth onClick={() => void store.start("short").then(save)}>
            Versão de 3 minutos
          </Button>
        </MestreTalk>
        {skip}
      </div>
    );
  }

  if (waiting) {
    return (
      <div className="flex flex-col gap-5">
        <Card title={frame.title}>
          <p className="text-xl leading-relaxed">{WAITING}</p>
        </Card>
        <Button fullWidth onClick={() => setWaiting(false)}>
          Continuar
        </Button>
        {skip}
      </div>
    );
  }

  const finish = async (current: LessonResume) => {
    setFinishing(true);
    try {
      setOutcome(await store.complete(current));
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

  return (
    <BossStage pack={pack} kit={kit} resume={resume} steps={steps} treasure={treasure} frameOn={frameOn} finishing={finishing} onSave={save} onNext={next} />
  );
}

/**
 * One step of the Guardião Day, the waiting card aside. Inside the frame: no step bar (no counter, I39), the Tesouro
 * announced, the hint after the first answer and "Pular o Guardião"; before it, the Aquecimento as a lesson.
 */
export function BossStage({
  pack,
  kit,
  resume,
  steps,
  treasure,
  frameOn,
  finishing,
  onSave,
  onNext: next,
}: {
  pack: LessonPack;
  kit: BossKit;
  resume: LessonResume;
  steps: readonly BossStep[];
  treasure: TreasurePack | null;
  frameOn: boolean;
  finishing: boolean;
  onSave: (resume: LessonResume) => void;
  onNext: () => void;
}) {
  const frame = pack.boss_frame;
  if (!frame) return null;
  const start = frameStart(steps);
  const inFrame = start !== null && resume.step >= start;
  const current = steps[resume.step];
  const onFirstAnswer = (answer: FirstAnswer) => onSave({ ...resume, answers: kit.recordFirstAnswer(resume.answers, answer.slot, answer) });
  let body = null;
  if (current?.type === "frame") {
    const screen = frame.screens[current.index];
    const last = current.index === frame.screens.length - 1;
    body = screen ? (
      <FrameScreen key={screen.id} title={frame.title} text={screen.text} treasure={last ? treasure : null} animate={frameOn} onNext={next} />
    ) : null;
  } else if (current?.type === "screen") {
    body = <kit.MicrolessonScreen key={current.screen.id} screen={current.screen} narrated={narrated(pack)} onNext={next} />;
  } else if (current) {
    const playable =
      current.type === "item"
        ? kit.toPlayable(current.item, resume.attempt_id, current.item.slot, "core")
        : resume.review
          ? kit.toPlayable({ ...resume.review.source.item, slot: 99 }, resume.attempt_id, 99, "review")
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
        <GlowCard key={playable.slot}>
          <kit.DiscernmentView item={playable.item} onNext={next} />
        </GlowCard>
      );
    } else {
      const answered = playable.slot in resume.answers;
      const hints = inFrame ? hintsOf(pack, playable.slot) : null;
      body = (
        <>
          <GlowCard key={playable.slot}>
            {playable.purpose === "review" ? <p className="mb-3 text-lg font-semibold text-primary">Revisão: para não esquecer</p> : null}
            <kit.ItemView
              item={playable}
              answered={answered}
              onFirstAnswer={onFirstAnswer}
              onNext={next}
              {...(inFrame ? { incorrectTitle: "Ainda não. Quer uma pista?" } : {})}
            />
          </GlowCard>
          {hints ? <HintPanel key={`hints-${playable.slot}`} steps={hints} answered={answered} explanation={kit.explanationOf(playable)} /> : null}
        </>
      );
    }
  }

  return (
    <div className="flex flex-col gap-5" data-testid="boss-player">
      {inFrame ? null : <LessonPhases current={resume.step + 1} total={steps.length} phase={phaseOf(current, start)} />}
      {inFrame && current?.type !== "frame" && treasure ? <Announcement name={treasure.name} /> : null}
      {finishing ? <p role="status">Guardando neste celular…</p> : body}
      {frameOn && !finishing ? <SkipLink /> : null}
    </div>
  );
}

/** RF-44: always there while the Moldura is on, from the first screen. It only navigates: nothing is lost (CA4, CA8). */
function SkipLink() {
  return (
    <Link href="/learn" className={buttonClassName("quiet", true)}>
      Pular o Guardião
    </Link>
  );
}

/** "Ao concluir, você guarda: {name}" with the fixed name of the content (RF-44, RF-45 CA2, I40). No chest, no drumroll. */
function Announcement({ name }: { name: string }) {
  return <p className="rounded-xl border border-line/40 bg-surface px-4 py-3 text-lg">Ao concluir, você guarda: {name}</p>;
}

/** The scam as a mechanism (FJ-22, I39): a flyer under a magnifying glass. No face, no person, no people. */
function FlyerArt() {
  return (
    <svg viewBox="0 0 320 110" className="h-auto w-full" aria-hidden="true" focusable="false">
      <g fill="#e6edfa" opacity="0.7">
        <circle cx="24" cy="18" r="1.5" />
        <circle cx="70" cy="40" r="1" />
        <circle cx="290" cy="22" r="1.5" />
        <circle cx="250" cy="70" r="1" />
        <circle cx="140" cy="12" r="1" />
      </g>
      <g transform="rotate(-6 150 60)">
        <rect x="104" y="18" width="92" height="80" rx="6" fill="#f6f8fc" />
        <rect x="116" y="30" width="68" height="12" rx="3" fill="#9fb2ff" />
        <rect x="116" y="50" width="52" height="6" rx="3" fill="#d5def0" />
        <rect x="116" y="62" width="60" height="6" rx="3" fill="#d5def0" />
        <rect x="116" y="74" width="40" height="6" rx="3" fill="#d5def0" />
      </g>
      <g fill="none" stroke="#6fe3ff" strokeWidth="5" strokeLinecap="round">
        <circle cx="206" cy="58" r="22" />
        <path d="M222 74 L244 96" />
      </g>
    </svg>
  );
}

/** One opening screen: the frame title over a night scene, the text on a solid card (RNF-18 item 8). */
function FrameScreen({
  title,
  text,
  treasure,
  animate,
  onNext,
}: {
  title: string;
  text: string;
  treasure: TreasurePack | null;
  animate: boolean;
  onNext: () => void;
}) {
  const ref = useEntrance<HTMLDivElement>(animate, text);
  return (
    <div ref={ref} className="flex flex-col gap-5" data-testid="boss-opening">
      <div className="flex flex-col gap-2 rounded-2xl bg-[#101a33] p-5 text-white">
        <FlyerArt />
        <h2 className="text-2xl font-semibold">{title}</h2>
      </div>
      <Card>
        <p className="text-xl leading-relaxed whitespace-pre-line">{text}</p>
      </Card>
      {treasure ? <Announcement name={treasure.name} /> : null}
      <Button fullWidth onClick={onNext}>
        Continuar
      </Button>
    </div>
  );
}

/**
 * "Me dá uma pista" (RF-44, RN-144): absent before the first answer of the slot, then one step at a time, 1, 2, 3.
 * Local only: nothing is recorded, nothing is counted.
 */
function HintPanel({ steps, answered, explanation }: { steps: readonly [HintStep, HintStep, HintStep]; answered: boolean; explanation: string }) {
  const [shown, setShown] = useState(0);
  return (
    <div className="flex flex-col gap-3">
      {shown > 0 ? (
        <ol aria-label="Pistas" aria-live="polite" className="flex flex-col gap-2" data-testid="hints">
          {steps.slice(0, shown).map((step, index) => (
            <li key={index} className="rounded-xl bg-primary-soft px-4 py-3 text-lg">
              {hintText(step, explanation)}
            </li>
          ))}
        </ol>
      ) : null}
      {canAskHint(answered, shown) ? (
        <Button variant="secondary" fullWidth onClick={() => setShown(shown + 1)}>
          Me dá uma pista
        </Button>
      ) : null}
    </div>
  );
}

/** A notebook page with a line of light: the Tesouro is a page, never a chest or a coin (RN-139 item 5). */
function PageArt() {
  return (
    <svg viewBox="0 0 120 60" className="h-12 w-24" aria-hidden="true" focusable="false">
      <rect x="20" y="6" width="80" height="48" rx="5" fill="#f6f8fc" stroke="#9fb2ff" strokeWidth="2" />
      <path d="M60 8 V52" stroke="#d5def0" strokeWidth="2" />
      <path d="M30 20 H52 M30 30 H50 M68 20 H90 M68 30 H86" stroke="#d5def0" strokeWidth="3" strokeLinecap="round" />
      <path d="M30 42 H90" stroke="#6fe3ff" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** The Tesouro page (RF-45): title, sentences and the action outside the screen. It is kept by the Mapa projection. */
function TreasurePage({ treasure, replay, animate }: { treasure: TreasurePack; replay: boolean; animate: boolean }) {
  const ref = useEntrance<HTMLElement>(animate && !replay, treasure.id);
  return (
    <section
      ref={ref}
      aria-labelledby="treasure-title"
      className="flex flex-col gap-3 rounded-2xl border border-line/40 bg-surface p-5"
      data-testid="treasure-page"
    >
      <div className="flex items-center gap-3">
        <PageArt />
        <p className="text-lg">Tesouro guardado: {treasure.name}</p>
      </div>
      <h3 id="treasure-title" className="text-xl font-semibold">
        {treasure.page.title}
      </h3>
      <ul className="flex list-disc flex-col gap-2 pl-6 text-lg">
        {treasure.page.sentences.map((sentence) => (
          <li key={sentence}>{sentence}</li>
        ))}
      </ul>
      <p className="text-lg">
        <span className="font-semibold">Para levar lá para fora:</span> {treasure.outside_action}
      </p>
      <p className="text-lg">
        {replay ? "Esta página continua no seu Caderno de descobertas, em Eu." : "Esta página foi para o seu Caderno de descobertas, em Eu."}
      </p>
    </section>
  );
}

/**
 * Fim natural of the Guardião (RF-54 with CA3): "Você voltou para Casa", what was practiced, the Tesouro and the Descoberta,
 * the Mission, "Voltar para casa". Nothing starts by itself (CA2), no number (CA1). In replay nothing was kept again.
 */
function BossEnd({
  pack,
  treasure,
  practiced,
  replay,
  animate,
  onMission,
}: {
  pack: LessonPack;
  treasure: TreasurePack | null;
  practiced: readonly string[];
  replay: boolean;
  animate: boolean;
  onMission: () => void;
}) {
  return (
    <div className="lesson-end flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="lesson-end__light shrink-0" />
        <h2 className="text-2xl font-semibold">{replay ? "Você jogou de novo" : "Você voltou para Casa"}</h2>
      </div>
      {replay ? <p className="text-lg">Nada mudou no seu caminho: o que você guardou continua guardado.</p> : <Practiced practiced={practiced} />}
      {treasure ? <TreasurePage treasure={treasure} replay={replay} animate={animate} /> : null}
      {pack.discovery && !replay ? <p className="text-lg">Descoberta: {pack.discovery.caption}</p> : null}
      {replay ? null : (
        <>
          <section className="lesson-mission">
            <p className="lesson-mission__tag text-lg">
              <OutsideIcon />
              Missão do Dia
            </p>
            <h3 className="text-xl font-semibold leading-snug">Agora, fora da tela</h3>
            {/* With a Tesouro its page already says it: "Para levar lá para fora" is this Mission (RN-116). */}
            {treasure ? null : <p className="text-xl">{pack.mission.main.text}</p>}
            <Button fullWidth onClick={onMission}>
              Ver a missão
            </Button>
          </section>
        </>
      )}
      <Link href="/learn" className={buttonClassName("secondary", true)}>
        Voltar para casa
      </Link>
      <p className="text-lg">Por hoje está bom? Até a próxima.</p>
    </div>
  );
}
