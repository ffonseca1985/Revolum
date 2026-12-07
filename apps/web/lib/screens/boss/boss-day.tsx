"use client";

import type { LessonPack, TreasurePack } from "@evolum/content/domain";
import { recordFirstAnswer } from "@evolum/learning/domain";
import { lazy, Suspense, useMemo } from "react";
import { completeLesson, startLessonAttempt } from "../../local/attempts";
import { requestPersistentStorageOnce } from "../../local/meta-db";
import { writeResume, type LessonResume } from "../../local/profile-db";
import { loadManifest, loadPack } from "../../packs/pack-client";
import { Listen } from "../../speech/listen";
import { DiscernmentView } from "../lesson/discernment-view";
import { ItemView } from "../lesson/item-view";
import { MicrolessonScreen } from "../lesson/microlesson-screen";
import { explanationOf, lessonSteps, toPlayable } from "../lesson/playable";
import type { BossKit } from "./store";

// Loaded only when the Day has a boss_frame: the Guardião is not in the initial JS of /day/[n] (RNF-01).
const BossPlayer = lazy(() => import("./boss-player").then((module) => ({ default: module.BossPlayer })));

async function loadTreasure(id: string): Promise<TreasurePack | null> {
  const hash = (await loadManifest())?.treasures[id];
  const file = hash ? ((await loadPack(hash)) as unknown as TreasurePack | null) : null;
  return file?.kind === "treasure" ? file : null;
}

export interface BossDayProps {
  readonly profileId: string;
  readonly pack: LessonPack;
  readonly contentHash: string;
  readonly resume: LessonResume | undefined;
  /** The Day is done: the Guardião plays in `replay` (RF-55). */
  readonly replay: boolean;
  /** RF-56. */
  readonly frameOff: boolean;
  readonly listen: boolean;
  /** "Ver a missão" on the Fim natural. */
  readonly onMission: () => void;
}

/** The Guardião of a Trecho (RF-44): the lesson pieces and the device, handed to the lazy player. */
export function BossDay({ profileId, pack, contentHash, ...props }: BossDayProps) {
  const kit = useMemo<BossKit>(
    () => ({
      ItemView,
      MicrolessonScreen,
      DiscernmentView,
      Listen,
      toPlayable,
      explanationOf,
      lessonSteps,
      recordFirstAnswer,
      start: (variant) => startLessonAttempt(profileId, pack, contentHash, variant),
      save: (resume) => void writeResume(profileId, resume),
      complete: async (resume) => {
        const outcome = await completeLesson(profileId, pack, resume);
        void requestPersistentStorageOnce();
        return outcome;
      },
      loadTreasure,
    }),
    [profileId, pack, contentHash],
  );
  return (
    <Suspense fallback={<p role="status">Abrindo o Guardião…</p>}>
      <BossPlayer pack={pack} contentHash={contentHash} kit={kit} {...props} />
    </Suspense>
  );
}
