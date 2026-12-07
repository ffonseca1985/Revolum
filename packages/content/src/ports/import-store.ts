import type { ImportPlan, LessonVersionImport } from "../domain/index.ts";

/**
 * Writer of the imported catalog (schema `content`, §7.1), used by content:import. The Drizzle adapter belongs to
 * the persistence stage (E2); until it exists, the script runs as a dry run.
 */
export interface ContentImportStore {
  upsertPath(path: ImportPlan["paths"][number]): Promise<void>;
  /** Inserts new competencies and refreshes `reviewable` (RN-29). */
  upsertCompetencies(competencies: ImportPlan["competencies"]): Promise<void>;
  /** Inserts template versions not yet stored. A stored version is never updated (RN-34a). */
  insertMissingTemplates(templates: ImportPlan["templates"]): Promise<void>;
  /** True when (path, day, content_hash) is already stored: importing twice creates nothing (RF-36 CA2). */
  lessonVersionExists(key: { path_code: string; day_number: number; content_hash: string }): Promise<boolean>;
  /** Inserts the lesson version with its slots, authored items, mission version and reviews, atomically. */
  insertLessonVersion(lesson: LessonVersionImport): Promise<void>;
}
