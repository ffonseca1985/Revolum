import type { LessonPack } from "@evolum/content/domain";
import { DEFAULT_PATH_CODE, MAX_DAY_NUMBER as CONTENT_MAX_DAY_NUMBER } from "@evolum/content/domain";
import { projectTree } from "@evolum/economy/domain";
import { describe, expect, it } from "vitest";
import { manifestPackHashes } from "../packs/pack-hashes";
import { DAY_ROUTES, DEFAULT_PATH, dayKey, MAX_DAY_NUMBER, parseDayKey, parseDayParam } from "../path/days";
import { treeFacts } from "../tree/facts";
import { migrateDayDoneV1, migrateProgressV1, migrateResumeV1, missionHistoryOf, type MissionStatus } from "./profile-migration";

/** A v1 device (one Trilha, keys by day number), as an E6 build left it. */
const v1 = {
  daysDone: [{ day_number: 7, done_on: "2026-12-01" }],
  resume: [{ day_number: 3, content_hash: "h3", attempt_id: "a3", started_at: "x", variant: "full", step: 4, answers: {}, review: null }],
  queue: [
    { client_event_id: "e1", type: "mission_status", payload: { mission_code: "d01.troco", status: "tentei" } },
    { client_event_id: "e2", type: "mission_status", payload: { mission_code: "d01.troco", status: "nao_deu" } },
    { client_event_id: "e3", type: "attempt", payload: { kind: "lesson", day_number: 1 } },
  ],
  progress: {
    xp: { total: 40 },
    competencies: {},
    review_sources: {},
    labels: { "troco.completar": "Troco" },
    lessons: { "1": { variant: "full", done_on: "2026-11-30" }, "8": { variant: "short", done_on: "2026-12-02" } },
    missions: {
      "d01.troco": { day_number: 1, status: "nao_deu" as MissionStatus },
      "d08.preco": { day_number: 8, status: "fiz" as MissionStatus },
      "d07.descanso": { day_number: 7, status: null },
    },
  },
};

const pack = (day: number): LessonPack =>
  ({
    path: DEFAULT_PATH,
    day_number: day,
    kind: day === 7 ? "rest" : "lesson",
    regime: day === 7 ? null : "techne",
    confessional: false,
    axes: day === 7 ? [] : ["M"],
    competencies: day === 7 ? [] : [{ code: "troco.completar", axis: "M", label: "Troco", reviewable: true }],
  }) as unknown as LessonPack;

describe("profile database v1 → v2 (RN-112, MJ-2)", () => {
  const progress = migrateProgressV1(v1.progress, v1.queue);

  it("nothing disappears: every Day done, lesson half-way and mission stays, under the key of Renovar a Mente (I4, I5)", () => {
    expect(v1.daysDone.map(migrateDayDoneV1)).toEqual([{ key: "renovar-a-mente:7", path: DEFAULT_PATH, day_number: 7, done_on: "2026-12-01", done_at: null }]);
    expect(v1.resume.map(migrateResumeV1)).toEqual([{ ...v1.resume[0], key: "renovar-a-mente:3", path: DEFAULT_PATH }]);
    expect(progress.lessons).toEqual({ "renovar-a-mente:1": v1.progress.lessons["1"], "renovar-a-mente:8": v1.progress.lessons["8"] });
    expect(Object.keys(progress.missions).sort()).toEqual(Object.keys(v1.progress.missions).sort());
    expect(progress.labels).toEqual(v1.progress.labels);
    // RN-135 item 6: the frozen XP is carried over, never read nor changed.
    expect(progress.xp).toEqual(v1.progress.xp);
  });

  it("a Tentei followed by a Não deu keeps the Tentei in the durable history", () => {
    expect(progress.missions["d01.troco"]).toEqual({ path: DEFAULT_PATH, day_number: 1, status: "nao_deu", ever_done: "tentei" });
    expect(progress.missions["d08.preco"]?.ever_done).toBe("fiz");
    expect(progress.missions["d07.descanso"]?.ever_done).toBeNull();
  });

  it("A-5: the same profile gives the same Árvore before and after the migration", () => {
    // v1 reading (J5): Days done by number, mission history from the queued marks.
    const doneV1 = new Set([...v1.daysDone.map((d) => d.day_number), ...Object.keys(v1.progress.lessons).map(Number)]);
    const before = projectTree(
      treeFacts({
        donePacks: [...doneV1].sort().map(pack),
        missionStatus: Object.fromEntries(Object.entries(v1.progress.missions).map(([code, m]) => [code, m.status])),
        missionHistory: v1.queue.flatMap((e) =>
          e.type === "mission_status" ? [{ missionCode: String(e.payload.mission_code), status: e.payload.status as MissionStatus }] : [],
        ),
        mastered: [],
        faithSeen: [],
      }),
      "adult",
    );
    // v2 reading (J3): keys "{path}:{n}" of every Trilha, durable history in progress_cache; the queue may be empty.
    const doneV2 = [...v1.daysDone.map(migrateDayDoneV1).map((d) => d.key), ...Object.keys(progress.lessons)];
    const after = projectTree(
      treeFacts({
        donePacks: doneV2.map((key) => pack(parseDayKey(key)!.day)).sort((a, b) => a.day_number - b.day_number),
        missionStatus: Object.fromEntries(Object.entries(progress.missions).map(([code, m]) => [code, m.status])),
        missionHistory: missionHistoryOf(progress.missions),
        mastered: [],
        faithSeen: [],
      }),
      "adult",
    );
    expect(after).toEqual(before);
    expect(after.roots).toEqual(["d01.troco", "d08.preco"]);
  });
});

describe("Trilhas on the device (J3)", () => {
  it("MJ-3: static Day routes go from 1 to 30, the same limit as the content check", () => {
    expect(MAX_DAY_NUMBER).toBe(CONTENT_MAX_DAY_NUMBER);
    expect(DAY_ROUTES).toEqual(Array.from({ length: 30 }, (_, i) => i + 1));
    expect(parseDayParam("30")).toBe(30);
    expect(parseDayParam("31")).toBeNull();
    expect(parseDayParam("0")).toBeNull();
  });

  it("RF-02 CA4: the default Trilha is Renovar a Mente, the one of content/", () => {
    expect(DEFAULT_PATH).toBe(DEFAULT_PATH_CODE);
    expect(dayKey("renovar-a-mente", 12)).toBe("renovar-a-mente:12");
    expect(parseDayKey("renovar-a-mente:12")).toEqual({ path: "renovar-a-mente", day: 12 });
  });

  it("RN-113: the packs a device keeps depend only on the manifest, never on the profile", () => {
    const manifest = {
      format: 2,
      paths: { "renovar-a-mente": { days: { "1": "b", "3": "a" } }, "segunda-trilha": { days: { "1": "c", "2": "a" } } },
    };
    expect(manifestPackHashes(manifest)).toEqual(["a", "b", "c"]);
    expect(manifestPackHashes({ format: 1, path: "renovar-a-mente", days: { "1": "z" } })).toEqual(["z"]);
    // J7: the Guia packs too, so the balloon and "Quem é este guia?" open offline.
    expect(manifestPackHashes({ ...manifest, guides: { pitagoras: "g", socrates: "a" } })).toEqual(["a", "b", "c", "g"]);
  });
});
