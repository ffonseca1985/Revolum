import type { LessonPack, TreasurePack } from "@evolum/content/domain";
import type { LessonVariant, recordFirstAnswer } from "@evolum/learning/domain";
import type { LessonOutcome } from "../../local/attempts";
import type { LessonResume } from "../../local/profile-db";
import type { DiscernmentView } from "../lesson/discernment-view";
import type { ItemView } from "../lesson/item-view";
import type { MicrolessonScreen } from "../lesson/microlesson-screen";
import type { explanationOf, lessonSteps, toPlayable } from "../lesson/playable";
import type { Listen } from "../../speech/listen";

/**
 * What the Guardião player borrows from the lesson player and from the device, handed in by `BossDay` (./boss-day).
 * The lazy chunk then carries only the frame's own code (RNF-01: JS da Moldura by `import()`), and the lesson pieces
 * stay the very same ones the Day already loaded: the Items are identical with and without the Moldura (RF-56 CA1).
 */
export interface BossKit {
  readonly ItemView: typeof ItemView;
  readonly MicrolessonScreen: typeof MicrolessonScreen;
  readonly DiscernmentView: typeof DiscernmentView;
  readonly Listen: typeof Listen;
  readonly toPlayable: typeof toPlayable;
  readonly explanationOf: typeof explanationOf;
  readonly lessonSteps: typeof lessonSteps;
  readonly recordFirstAnswer: typeof recordFirstAnswer;
  /** Opens an attempt in memory (startLessonAttempt): it reads the progress and writes nothing. */
  readonly start: (variant: LessonVariant) => Promise<LessonResume>;
  /** Keeps the resume point (lesson_resume). */
  readonly save: (resume: LessonResume) => void;
  /** Completes the lesson (RN-02): one transaction over progress_cache, sync_queue and lesson_resume. */
  readonly complete: (resume: LessonResume) => Promise<LessonOutcome>;
  readonly loadTreasure: (id: string) => Promise<TreasurePack | null>;
}

export type AttemptStore = Pick<BossKit, "start" | "save" | "complete">;

/**
 * Where the attempt goes. Playing: the device, like any lesson. Replay (RF-55, RN-119): nowhere. No attempt, no
 * sync_queue, no lesson_resume and no state; the Árvore, the Mapa and the Caderno stay as they were (CA2).
 */
export function attemptStore(kit: BossKit, pack: LessonPack, replay: boolean): AttemptStore {
  if (!replay) return { start: kit.start, save: kit.save, complete: kit.complete };
  return {
    start: async (variant) => ({ ...(await kit.start(variant)), review: null }),
    save: () => undefined,
    complete: async (resume) => {
      const answered = new Set(Object.values(resume.answers).flatMap((answer) => (answer.competency ? [answer.competency] : [])));
      return {
        practiced: pack.competencies.filter((c) => answered.has(c.code)).map((c) => c.label),
        firstLesson: false,
      };
    },
  };
}
