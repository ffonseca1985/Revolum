"use client";

import type { LessonPack } from "@evolum/content/domain";
import { Button, buttonClassName } from "@evolum/ui/button";
import { Card } from "@evolum/ui/card";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { markRestDayDone, planReview, type LessonOutcome } from "../../local/attempts";
import { localCalendarDay, uuidv7 } from "../../local/ids";
import { requestPersistentStorageOnce } from "../../local/meta-db";
import { readDaysDone, readProgress, readResume, type LessonResume, type ReviewPlan } from "../../local/profile-db";
import { activePathOf, useActiveProfile } from "../../local/use-active-profile";
import { loadPack, loadPath } from "../../packs/pack-client";
import { dayKey } from "../../path/days";
import { LessonEnd } from "../lesson/lesson-end";
import { LessonPlayer } from "../lesson/lesson-player";
import { WordTalk } from "../lesson/word-talk";
import { DesertMoment } from "../lesson/desert-moment";
import { ReviewSession } from "../lesson/review-session";
import { BossDay } from "../boss/boss-day";
import { AgeDeclaration } from "../start/age-declaration";
import { applyFontSize } from "../start/font-size";
import { OnboardingAfterLesson, OnboardingStart } from "../start/onboarding";
import { DayWorld } from "./day-world";
import { MissionView } from "./mission-view";
import { isStory, StoryView } from "./story-view";

type Loaded =
  | { readonly kind: "loading" }
  | { readonly kind: "soon" }
  | { readonly kind: "beyond"; readonly dayCount: number }
  | { readonly kind: "pack"; readonly pack: LessonPack; readonly hash: string; readonly resume: LessonResume | undefined; readonly done: boolean };

/**
 * Phases after the core. Screen states of this route: never a segment, query string or fragment (§8.6, RF-17 CA5).
 */
type Phase =
  | { readonly kind: "core" }
  | { readonly kind: "end"; readonly outcome: LessonOutcome }
  /** F-20: the Palavra do Mestre, between the lesson (or the Guardião) and what comes next. */
  | { readonly kind: "word"; readonly then: Phase }
  | { readonly kind: "rest_review"; readonly plan: ReviewPlan; readonly label: string }
  | { readonly kind: "mission" }
  | { readonly kind: "optional" }
  | { readonly kind: "onboarding" }
  | { readonly kind: "finished" };

function SoonCard() {
  return (
    <Card title="Em breve">
      <p className="text-lg">Este Dia ainda está sendo preparado. Quando ficar pronto, ele aparece aqui.</p>
    </Card>
  );
}

/** MJ-3: `/day/[n]` above the day_count of the Trilha ativa. Answers 200, like every static Day route. */
function BeyondCard({ dayCount }: { dayCount: number }) {
  return (
    <Card title={`Este caminho tem ${dayCount} Paradas.`}>
      <Link href="/learn" className="text-lg text-primary underline underline-offset-4">
        Ver o Mapa
      </Link>
    </Card>
  );
}

/**
 * Screen of one Day (`/day/[n]`) of the Trilha ativa, which is state of the profile and never part of the URL
 * (RN-111). Looks the Day up in the manifest kept on the device; without a pack it shows "Em breve" (RF-09 CA2, CA3). With a pack: 18+ declaration (RF-04) and onboarding screen 1 (RF-03) the first time,
 * then the lesson player (RF-10 to RF-13) and the Fim natural (RF-54) or the Day of pause (RN-27), the Mission (RF-15) and the optional block.
 */
export function DayScreen({ day }: { day: number }) {
  const active = useActiveProfile();
  const profileId = active.status === "ready" ? (active.profile?.profile_id ?? null) : null;
  const [loaded, setLoaded] = useState<Loaded>({ kind: "loading" });
  const [phase, setPhase] = useState<Phase>({ kind: "core" });
  const [again, setAgain] = useState(false);
  const prefs = active.status === "ready" ? active.prefs : null;
  const activePath = activePathOf(active);

  useEffect(() => {
    if (prefs) applyFontSize(prefs.font_size);
  }, [prefs]);

  // Each phase (end, Palavra, Missão, story) starts at its top, not where the last one was scrolled to.
  useEffect(() => {
    document.querySelector(".day-world__content")?.scrollTo({ top: 0 });
  }, [phase]);

  useEffect(() => {
    if (activePath === null) return;
    let alive = true;
    void (async () => {
      const path = await loadPath(activePath);
      if (path && day > path.day_count) {
        if (alive) setLoaded({ kind: "beyond", dayCount: path.day_count });
        return;
      }
      const hash = path?.days[String(day)];
      const pack = hash ? await loadPack(hash) : null;
      if (!hash || !pack) {
        if (alive) setLoaded({ kind: "soon" });
        return;
      }
      let resume: LessonResume | undefined;
      let done = false;
      if (profileId) {
        const key = dayKey(pack.path, day);
        resume = await readResume(profileId, pack.path, day);
        done = pack.kind === "rest" ? (await readDaysDone(profileId)).includes(key) : key in (await readProgress(profileId)).lessons;
      }
      if (alive) setLoaded({ kind: "pack", pack, hash, resume, done });
    })();
    return () => {
      alive = false;
    };
  }, [day, profileId, activePath]);

  const header = (title?: string) => (
    <div className="day-copy day-world__head">
      {title ? <p className="day-world__kicker">Dia {day}</p> : null}
      <h1 className="day-world__title">{title ?? `Dia ${day}`}</h1>
    </div>
  );

  if (loaded.kind === "loading" || active.status === "loading") return <DayWorld>{header()}</DayWorld>;
  if (loaded.kind === "beyond") {
    return (
      <DayWorld>
        {header()}
        <BeyondCard dayCount={loaded.dayCount} />
      </DayWorld>
    );
  }
  // The forgiveness Day needs the Protocolo P screens (E11): until then it is not played here.
  if (loaded.kind === "soon" || loaded.pack.sensitive_topic || loaded.pack.lesson?.safety_gate) {
    return (
      <DayWorld>
        {header()}
        <SoonCard />
      </DayWorld>
    );
  }

  const { pack, hash } = loaded;
  const wrap = (body: ReactNode) => (
    <DayWorld path={pack.path}>
      <div className="lesson-layout flex flex-col gap-5" data-path={pack.path}>
        {header(pack.title)}
        <div className="day-content flex min-w-0 flex-col gap-5">{body}</div>
      </div>
    </DayWorld>
  );

  if (!active.profile?.adult_declared_at) return wrap(<AgeDeclaration onDeclared={() => active.reload()} />);
  const profile = active.profile;
  const currentPrefs = prefs;
  if (!currentPrefs) return wrap(null);
  if (!currentPrefs.onboarding_start_seen) return wrap(<OnboardingStart profileId={profile.profile_id} prefs={currentPrefs} onDone={() => active.reload()} />);

  const afterCore = () => setPhase({ kind: "mission" });
  const afterOptional = (): Phase => (currentPrefs.onboarding_after_lesson_seen ? { kind: "finished" } : { kind: "onboarding" });
  const afterMission = () => setPhase(isStory(pack.optional_block) ? { kind: "optional" } : afterOptional());

  const withWord = (then: Phase): Phase => (pack.word ? { kind: "word", then } : then);

  switch (phase.kind) {
    case "word":
      return pack.word ? wrap(<WordTalk word={pack.word} onDone={() => setPhase(phase.then)} />) : null;
    case "end":
      return wrap(<LessonEnd practiced={phase.outcome.practiced} mission={pack.mission.main.text} onMission={afterCore} />);
    case "rest_review":
      return wrap(<ReviewSession profileId={profile.profile_id} plan={phase.plan} label={phase.label} onDone={afterCore} />);
    case "mission":
      return wrap(<MissionView profileId={profile.profile_id} path={pack.path} dayNumber={day} mission={pack.mission} onNext={afterMission} />);
    case "optional":
      return isStory(pack.optional_block) ? wrap(<StoryView story={pack.optional_block} onDone={() => setPhase(afterOptional())} />) : null;
    case "onboarding":
      return wrap(<OnboardingAfterLesson profileId={profile.profile_id} onDone={() => setPhase({ kind: "finished" })} />);
    case "finished":
      return wrap(
        <>
          <Card title="Dia concluído">
            <p className="text-lg">Até a próxima. O app espera por você, sem pressa.</p>
          </Card>
          <Link href="/today" className={buttonClassName("primary", true)}>
            Ir para Hoje
          </Link>
        </>,
      );
    case "core":
      break;
  }

  if (loaded.done && !again && !loaded.resume) {
    return wrap(
      <>
        <Card title="Você já concluiu este Dia">
          <p className="text-lg">Pode rever a missão, abrir o bloco opcional ou fazer de novo.</p>
        </Card>
        <Button fullWidth onClick={() => setPhase({ kind: "mission" })}>
          Ver a missão
        </Button>
        {isStory(pack.optional_block) ? (
          <Button variant="secondary" fullWidth onClick={() => setPhase({ kind: "optional" })}>
            Abrir o bloco opcional
          </Button>
        ) : null}
        {pack.kind === "lesson" ? (
          <Button variant="secondary" fullWidth onClick={() => setAgain(true)}>
            Fazer de novo
          </Button>
        ) : null}
      </>,
    );
  }

  // J6: the Guardião (RF-44); a done Day plays in replay (RF-55).
  if (pack.boss_frame) {
    return wrap(<BossDay profileId={profile.profile_id} pack={pack} contentHash={hash} resume={loaded.resume} replay={loaded.done} frameOff={currentPrefs.frame_off} onMission={() => setPhase(withWord({ kind: "mission" }))} />);
  }

  if (pack.kind === "rest") {
    return wrap(
      <RestDay
        pack={pack}
        onFollow={async () => {
          await markRestDayDone(profile.profile_id, pack.path, day);
          const progress = await readProgress(profile.profile_id);
          const plan = planReview(progress, localCalendarDay(), uuidv7(), []);
          setPhase(plan ? { kind: "rest_review", plan, label: progress.labels[plan.competency] ?? plan.competency } : { kind: "mission" });
        }}
      />,
    );
  }

  return wrap(
    <LessonPlayer
      profileId={profile.profile_id}
      pack={pack}
      contentHash={hash}
      resume={loaded.resume}
      onComplete={(outcome) => {
        void requestPersistentStorageOnce();
        setPhase(withWord({ kind: "end", outcome }));
      }}
    />,
  );
}

/** Day of pause (RN-27): its screens and "Seguir", which marks it done on this device only. */
function RestDay({ pack, onFollow }: { pack: LessonPack; onFollow: () => Promise<void> }) {
  // F-20a: the pause begins in the desert too (Mc 6:31). Memory only.
  const [crossed, setCrossed] = useState(false);
  if (pack.rest_desert && !crossed) return <DesertMoment desert={pack.rest_desert} seed={pack.day_number * 7 + pack.path.length} onDone={() => setCrossed(true)} go="Seguir para a pausa" />;
  return (
    <>
      {(pack.rest_screens ?? []).map((screen) => (
        <p key={screen.id} className="text-xl leading-relaxed whitespace-pre-line">
          {screen.text}
        </p>
      ))}
      <Button fullWidth onClick={() => void onFollow()}>
        Seguir
      </Button>
    </>
  );
}
