import { error, type Issue } from "./issues.ts";
import { dayFolder, type ContentModel, type ParsedFile } from "./model.ts";
import type { LessonDay } from "./schemas.ts";
import { normalize, phraseRegex } from "./terms.ts";

/**
 * Content rules of the game frame (J6): Trechos and Guardião (RN-115, RN-116, RN-145), Descoberta (RN-117), fixed
 * Tesouro and Descoberta (I40), Guardião without loss (I39), faith outside the game (I44) and names (RN-141).
 * Rules on raw files name the rule even when the schema also fails.
 */

type Raw = Record<string, unknown>;

const isRecord = (value: unknown): value is Raw => value !== null && typeof value === "object" && !Array.isArray(value);
const isDayFile = (path: string) => /^content\/days\/[^/]+\/[^/]+$/.test(path);
const FAITH_BLOCK_FILE = /^content\/(stories|practices|close-day|jewish\/blocks)\//;

/** Raw Day files of a Trilha, without the forgiveness substitute (RN-105). */
function rawDay(files: readonly ParsedFile[], pathCode: string, dayNumber: number): { path: string; data: Raw } | undefined {
  for (const { path, data } of files) {
    if (!isDayFile(path) || dayFolder(path) !== pathCode || !isRecord(data)) continue;
    if (data.day_number === dayNumber && data.forgiveness_substitute !== true) return { path, data };
  }
  return undefined;
}

/**
 * RN-115, RN-116, I39, I44 on the Trilha and its boss Days: the treasure exists and is used by one Trecho only; the
 * boss Day is a techne lesson, not confessional, without sensitive_flags nor content_warning, with a boss_frame; a
 * boss_frame only exists on a boss Day. In an adult-only Trilha the Tesouro's outside action is the Mission of the
 * boss Day (RN-116).
 */
export function bossDayIssues(files: readonly ParsedFile[], model: ContentModel): Issue[] {
  const issues: Issue[] = [];
  const bossDays = new Set<string>();
  const treasureUse = new Map<string, string>();
  for (const { file, value: path } of model.paths.values()) {
    path.segments.forEach((segment, index) => {
      const field = `segments.${index}`;
      if (segment.treasure) {
        if (!model.treasures.has(segment.treasure)) {
          issues.push(error(file, "RN-115", `Tesouro não encontrado: ${segment.treasure} (content/treasures/${segment.treasure}.yaml)`, `${field}.treasure`));
        }
        const other = treasureUse.get(segment.treasure);
        if (other) issues.push(error(file, "RN-115", `o Tesouro ${segment.treasure} já é guardado pelo Trecho ${other}: cada Tesouro tem um Guardião só`, `${field}.treasure`));
        treasureUse.set(segment.treasure, `${path.code}/${segment.id}`);
      }
      if (segment.boss_day === undefined) return;
      bossDays.add(`${path.code}:${segment.boss_day}`);
      const day = rawDay(files, path.code, segment.boss_day);
      if (!day) return; // The Day is not written yet: the Map shows "Em breve".
      const at = (rule: string, message: string, dayField?: string) => issues.push(error(day.path, rule, message, dayField));
      const d = day.data;
      if (d.kind !== "lesson") at("RN-115", "o Dia do Guardião é uma Lição (kind: lesson); Dia de pausa nunca é Guardião", "kind");
      else if (d.regime !== "techne") at("RN-115", "o Dia do Guardião é de regime techne (nunca ethos nem fé)", "regime");
      if (d.confessional !== false) at("I44", "a fé fica fora do jogo: Dia confessional não tem Guardião (boss_day) nem Tesouro", "confessional");
      if (Array.isArray(d.sensitive_flags) && d.sensitive_flags.length > 0) at("I39", "não existe Guardião em Dia com sensitive_flags", "sensitive_flags");
      if (d.content_warning === true) at("RN-115", "o Dia do Guardião não tem content_warning", "content_warning");
      if (!isRecord(d.boss_frame)) at("RN-115", "o Dia do Guardião precisa de boss_frame (título, telas de abertura, starts_at_slot e pistas)", "boss_frame");

      const treasure = segment.treasure ? model.treasures.get(segment.treasure) : undefined;
      const adultOnly = path.audience.every((band) => band === "adult");
      const mission = typeof d.mission === "string" ? model.missions.get(d.mission)?.value : undefined;
      if (treasure && adultOnly && mission && treasure.value.outside_action !== mission.main.text) {
        issues.push(
          error(treasure.file, "RN-116", `em Trilha adulta, a ação fora da tela do Tesouro é a Missão do Dia do Guardião: copie o texto de ${mission.code} (main.text)`, "outside_action"),
        );
      }
    });
  }
  for (const { path, data } of files) {
    if (!isDayFile(path) || !isRecord(data) || data.boss_frame === undefined) continue;
    if (!bossDays.has(`${String(data.path)}:${String(data.day_number)}`)) {
      issues.push(error(path, "RN-115", "boss_frame só existe no Dia do Guardião: o último Dia de um Trecho com boss_day", "boss_frame"));
    }
  }
  return issues;
}

/**
 * RN-145 and the hints of RN-115 on a valid boss Day. `starts_at_slot` is a slot of the Day; every pre/post slot comes
 * before it (Aquecimento). Hints: one per knowledge slot of the frame, none on the Aquecimento, no repeated slot; the
 * marker `template_explanation` only as step 3 of a generated slot.
 */
export function bossFrameIssues(file: string, lesson: LessonDay): Issue[] {
  const frame = lesson.boss_frame;
  if (!frame) return [];
  const issues: Issue[] = [];
  const start = frame.starts_at_slot;
  const bySlot = new Map(lesson.items.map((item) => [item.slot, item]));
  if (!bySlot.has(start)) issues.push(error(file, "RN-145", `starts_at_slot ${start} não é um slot desta Lição`, "boss_frame.starts_at_slot"));
  lesson.items.forEach((item, index) => {
    const role = item.assessment_role ?? "none";
    if (role !== "none" && item.slot >= start) {
      issues.push(
        error(file, "RN-145", `o slot ${item.slot} é ${role} e fica no Aquecimento, antes da moldura: precisa vir antes de starts_at_slot (${start})`, `items.${index}.slot`),
      );
    }
  });
  const seen = new Set<number>();
  frame.hints.forEach((hint, index) => {
    const field = `boss_frame.hints.${index}`;
    const item = bySlot.get(hint.slot);
    if (seen.has(hint.slot)) issues.push(error(file, "RN-115", `pista repetida para o slot ${hint.slot}`, `${field}.slot`));
    seen.add(hint.slot);
    if (!item) {
      issues.push(error(file, "RN-115", `pista para o slot ${hint.slot}, que não existe nesta Lição`, `${field}.slot`));
      return;
    }
    if (hint.slot < start) issues.push(error(file, "RN-145", `o slot ${hint.slot} é do Aquecimento: a pista em três degraus é só da moldura`, `${field}.slot`));
    hint.steps.forEach((step, stepIndex) => {
      if (typeof step === "string") return;
      if (stepIndex !== 2) {
        issues.push(error(file, "RN-115", "a interface do Template não expõe passos: só o degrau 3 pode mostrar a explicação inteira (template_explanation)", `${field}.steps.${stepIndex}`));
      } else if (item.source !== "template") {
        issues.push(error(file, "RN-115", `o slot ${hint.slot} é autoral: template_explanation só vale para Item gerado`, `${field}.steps.${stepIndex}`));
      }
    });
  });
  for (const item of lesson.items) {
    if (item.slot >= start && item.activity_kind === "knowledge" && !seen.has(item.slot)) {
      issues.push(error(file, "RN-115", `falta a pista em três degraus do slot ${item.slot} da moldura`, "boss_frame.hints"));
    }
  }
  return issues;
}

/**
 * RN-117 and I44 on raw files: no Descoberta on a confessional Day or a Day with sensitive_flags; no Descoberta,
 * Guardião nor Tesouro in a faith block. Descoberta ids are unique: a fixed id, the same for everybody (I40).
 */
export function discoveryIssues(files: readonly ParsedFile[]): Issue[] {
  const issues: Issue[] = [];
  const ids = new Map<string, string>();
  for (const { path, data } of files) {
    if (!isRecord(data)) continue;
    if (FAITH_BLOCK_FILE.test(path)) {
      for (const key of ["discovery", "boss_day", "boss_frame", "treasure"]) {
        if (key in data) issues.push(error(path, "I44", `a fé fica fora do jogo: bloco de fé não tem ${key} (Descoberta, Guardião ou Tesouro)`, key));
      }
      continue;
    }
    if (!isDayFile(path) || !isRecord(data.discovery)) continue;
    if (data.confessional === true) issues.push(error(path, "I44", "a fé fica fora do jogo: Dia confessional não tem Descoberta", "discovery"));
    if (Array.isArray(data.sensitive_flags) && data.sensitive_flags.length > 0) {
      issues.push(error(path, "RN-117", "Dia com sensitive_flags não tem Descoberta", "discovery"));
    }
    const id = data.discovery.id;
    if (typeof id === "string") {
      const other = ids.get(id);
      if (other) issues.push(error(path, "RN-117", `id de Descoberta repetido (também em ${other}): cada Descoberta tem id fixo próprio`, "discovery.id"));
      ids.set(id, path);
    }
  }
  return issues;
}

/** I40: words of chance. A key is refused when any of its snake/kebab parts is one of them. */
const CHANCE_WORDS = new Set(["chance", "probability", "random", "weight", "rarity"]);

/** I40: no field of chance anywhere in content/. */
export function chanceFieldIssues(files: readonly ParsedFile[]): Issue[] {
  const issues: Issue[] = [];
  for (const { path, data } of files) {
    const walk = (node: unknown, field: string) => {
      if (Array.isArray(node)) node.forEach((child, i) => walk(child, `${field}.${i}`));
      else if (isRecord(node)) {
        for (const [key, child] of Object.entries(node)) {
          const here = field ? `${field}.${key}` : key;
          if (key.toLowerCase().split(/[_-]/).some((part) => CHANCE_WORDS.has(part))) {
            issues.push(error(path, "I40", `Tesouro e Descoberta são fixos, iguais para todos: campo de acaso não existe ("${key}")`, here));
          }
          walk(child, here);
        }
      }
    };
    walk(data, "");
  }
  return issues;
}

/** I39: fields of loss or pressure that a Guardião never has (lives, time, energy, score, bonus). */
const LOSS_FIELD = /^(lives?|vidas?|hearts?|time|timer|time_limit|timeout|seconds|minutes|tempo|energy|energia|stamina|score|points|pontos|pontuacao|bonus|game_over)$/;

/** I39 on raw Day files: the boss_frame has no field for lives, time, energy or score. */
export function bossLossFieldIssues(files: readonly ParsedFile[]): Issue[] {
  const issues: Issue[] = [];
  for (const { path, data } of files) {
    if (!isDayFile(path) || !isRecord(data) || !isRecord(data.boss_frame)) continue;
    const walk = (node: unknown, field: string) => {
      if (Array.isArray(node)) node.forEach((child, i) => walk(child, `${field}.${i}`));
      else if (isRecord(node)) {
        for (const [key, child] of Object.entries(node)) {
          const here = `${field}.${key}`;
          if (LOSS_FIELD.test(key.toLowerCase())) issues.push(error(path, "I39", `o Guardião não tem vidas, tempo, energia nem pontuação ("${key}")`, here));
          walk(child, here);
        }
      }
    };
    walk(data.boss_frame, "boss_frame");
  }
  return issues;
}

/**
 * RN-141: words no Região (Trilha title), Trecho, Guardião (boss_frame.title) or Day title may contain. Places of final
 * destination and "jardim" (MJ-13). "Terra Prometida", "Canaã" and "Sião" are read as biblical places of final
 * destination [D2]; "Reino de Deus", "Jerusalém celestial" and "Terra Santa" too (content review m §4.2, P2-2) [D2].
 */
const FORBIDDEN_TITLE_WORDS = [
  "céu",
  "céus",
  "paraíso",
  "Éden",
  "Nova Jerusalém",
  "Terra Prometida",
  "Canaã",
  "Sião",
  "Reino de Deus",
  "Jerusalém celestial",
  "Terra Santa",
  "jardim",
  "jardins",
] as const;

/** The Sefirá names of RN-94, read from the `restricted_names` entry of content/lint/terms.yaml (one list, one place). */
function sefiraNames(model: ContentModel): string[] {
  const entry = model.terms?.value.terms.find((term) => term.kind === "restricted_names" && term.rule === "RN-94");
  return (entry?.patterns ?? []).filter((pattern) => !pattern.includes("_"));
}

/** RN-141 over the titles of Trilha, Trecho, Guardião and Day. */
export function gameNameIssues(model: ContentModel): Issue[] {
  const words = [...FORBIDDEN_TITLE_WORDS, ...sefiraNames(model)];
  const issues: Issue[] = [];
  const check = (file: string, field: string, title: string, what: string) => {
    const hit = words.find((word) => phraseRegex(word).test(normalize(title)));
    if (hit) issues.push(error(file, "RN-141", `nome proibido em título de ${what}: "${hit}" em "${title}"`, field));
  };
  for (const { file, value } of model.paths.values()) {
    check(file, "title", value.title, "Região");
    value.segments.forEach((segment, index) => {
      if (segment.place) check(file, `segments.${index}.place`, segment.place, "Trecho");
      check(file, `segments.${index}.arc`, segment.arc, "Trecho");
      if (segment.destination) check(file, `segments.${index}.destination`, segment.destination, "Trecho");
    });
  }
  for (const { file, value } of model.days) {
    check(file, "title", value.title, "Dia");
    if (value.kind === "lesson" && value.boss_frame) check(file, "boss_frame.title", value.boss_frame.title, "Guardião");
  }
  return issues;
}

/**
 * RN-165 (Revisão 3.2.1): the `arrival` line of a world is spoken by the Trilha's own Guia, so it needs a Guia and the
 * same one; a world of character (`quem_eu_me_torno`) never has a Guardião (RN-160, I39 by analogy with ethos).
 */
export function worldIssues(model: ContentModel): Issue[] {
  const issues: Issue[] = [];
  for (const { file, value: path } of model.paths.values()) {
    const world = path.world;
    if (!world) continue;
    world.arrival?.forEach((line, index) => {
      if (!path.guide) issues.push(error(file, "RN-165", "world.arrival só existe em Trilha com guide", `world.arrival.${index}`));
      else if (line.guide !== path.guide) issues.push(error(file, "RN-165", `a fala de chegada é do Guia da Trilha (${path.guide}), não de ${line.guide}`, `world.arrival.${index}.guide`));
    });
    if (world.kind === "quem_eu_me_torno" && path.segments.some((s) => s.boss_day !== undefined)) {
      issues.push(error(file, "RN-160", "mundo de caráter (quem_eu_me_torno) não tem Guardião (boss_day)", "world.kind"));
    }
  }
  return issues;
}
