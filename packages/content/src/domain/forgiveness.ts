import { error, type Issue } from "./issues.ts";
import type { Located, OptionalBlock } from "./model.ts";
import { collectReferences, overlaps, ref } from "./references.ts";
import type { LessonDay, Mission } from "./schemas.ts";
import { FORGIVENESS_TOPIC } from "./vocabulary.ts";

/** RN-101 rule 8: out of the MVP. */
const FORBIDDEN_FORGIVENESS_REFERENCES = [ref("MAT 18:21-22"), ref("MAT 6:14-15")];
const GENESIS_50_20 = ref("GEN 50:20");
const FORGIVENESS_SCREEN_REF = "care/forgiveness.yaml";

/** A Day "about forgiveness": its lesson or any block of it carries `topic: perdao`. */
export function isForgivenessDay(day: LessonDay, mission?: Mission, optional?: OptionalBlock): boolean {
  return [day.topics, mission?.topics ?? [], optional?.block.topics ?? []].some((topics) => topics.includes(FORGIVENESS_TOPIC));
}

/** Every `{input: free_text}` object of a value, with its field path. */
function freeTextFields(value: unknown, field = ""): { field: string; kind: unknown }[] {
  if (Array.isArray(value)) return value.flatMap((child, i) => freeTextFields(child, field ? `${field}.${i}` : String(i)));
  if (value === null || typeof value !== "object") return [];
  const record = value as Record<string, unknown>;
  const own = record.input === "free_text" ? [{ field, kind: record.free_text_kind }] : [];
  return [...own, ...Object.entries(record).flatMap(([key, child]) => freeTextFields(child, field ? `${field}.${key}` : key))];
}

/** Every `audio` key with a value, with its field path. */
function audioFields(value: unknown, field = ""): string[] {
  if (Array.isArray(value)) return value.flatMap((child, i) => audioFields(child, field ? `${field}.${i}` : String(i)));
  if (value === null || typeof value !== "object") return [];
  return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) => {
    const here = field ? `${field}.${key}` : key;
    return key === "audio" && child ? [here, ...audioFields(child, here)] : audioFields(child, here);
  });
}

/**
 * RN-101: the 14 rules of the Protocolo P lint. `day` is the forgiveness lesson; `mission` and `optional` are
 * the blocks of the same Day. Rule 10 (terms marked L) runs in the term lint, with rule code RN-101.10.
 */
export function forgivenessIssues(
  day: Located<LessonDay>,
  mission: Located<Mission> | undefined,
  optional: Located<OptionalBlock> | undefined,
  sliceDays: readonly number[],
): Issue[] {
  const issues: Issue[] = [];
  const { file, value: lesson } = day;
  const add = (where: string, rule: number, message: string, field?: string) => issues.push(error(where, `RN-101.${rule}`, message, field));
  const blocks: { file: string; value: unknown }[] = [day, ...(mission ? [mission] : []), ...(optional ? [{ file: optional.file, value: optional.value.block }] : [])];

  // 1
  if (lesson.content_warning !== true) add(file, 1, "Lição de perdão precisa de content_warning: true (aviso com \"Pular sem perda\")", "content_warning");
  // 2
  for (const flag of ["perdao_violencia", "abuso_poder"]) {
    if (!lesson.sensitive_flags.includes(flag as never)) add(file, 2, `sensitive_flags precisa conter ${flag}`, "sensitive_flags");
  }
  // 3 and 4
  if (lesson.safety_gate !== true) add(file, 3, "Lição de perdão precisa de safety_gate: true (Portão de segurança)", "safety_gate");
  const screens = lesson.microlesson.screens;
  const firstIndex = screens.findIndex((screen) => screen.id === lesson.forgiveness_first_screen);
  const firstItems = screens.findIndex((screen) => screen.kind === "items");
  if (!lesson.forgiveness_first_screen || firstIndex < 0 || screens[firstIndex]?.kind !== "forgiveness") {
    add(file, 3, "forgiveness_first_screen deve apontar para a tela kind: forgiveness (\"O que perdão não é\")", "forgiveness_first_screen");
  } else {
    if (firstItems >= 0 && firstItems < firstIndex) add(file, 3, "há tela de Item antes de \"O que perdão não é\"", `microlesson.screens.${firstItems}`);
    const screen = screens[firstIndex]!;
    if (screen.text || screen.ref !== FORGIVENESS_SCREEN_REF) {
      add(file, 4, `o texto de "O que perdão não é" vem só por referência a ${FORGIVENESS_SCREEN_REF}, nunca escrito na Lição`, `microlesson.screens.${firstIndex}`);
    }
  }
  // 5
  for (const block of [day, ...(optional ? [{ file: optional.file, value: optional.value.block }] : [])]) {
    const { review_domains: domains, reviews, topics } = block.value;
    if (!topics.includes(FORGIVENESS_TOPIC) && block !== day) continue;
    for (const domain of ["mental_health", "biblical_evangelical"] as const) {
      if (!domains.includes(domain)) add(block.file, 5, `review_domains precisa conter ${domain} (revisão conjunta)`, "review_domains");
    }
    const psi = reviews.filter((r) => r.domain === "mental_health").map((r) => r.block_hash);
    const evg = reviews.filter((r) => r.domain === "biblical_evangelical").map((r) => r.block_hash);
    if (psi.length > 0 && evg.length > 0 && !psi.some((hash) => evg.includes(hash))) {
      add(block.file, 5, "as assinaturas mental_health e biblical_evangelical precisam ter o mesmo block_hash", "reviews");
    }
  }
  // 6
  if (mission) {
    const m = mission.value;
    if (m.unsent_only !== true) add(mission.file, 6, "Missão de perdão só existe como carta não enviada (unsent_only: true)", "unsent_only");
    if (m.main.requires_contact) add(mission.file, 6, "Missão de perdão não pode exigir contato (main.requires_contact)", "main.requires_contact");
    if (m.variants.solo?.requires_contact) add(mission.file, 6, "Missão de perdão não pode exigir contato (variants.solo.requires_contact)", "variants.solo.requires_contact");
  }
  for (const block of blocks) {
    // 7
    for (const { field, kind } of freeTextFields(block.value)) {
      if (kind !== "unsent_letter") add(block.file, 7, "no Dia de perdão o único campo de texto livre é a carta não enviada", field);
    }
    const refs = collectReferences(block.value);
    // 8
    for (const forbidden of FORBIDDEN_FORGIVENESS_REFERENCES) {
      if (refs.some((r) => overlaps(r, forbidden))) add(block.file, 8, `referência fora do MVP no Dia de perdão: ${forbidden.book} ${forbidden.chapter}:${forbidden.verse_start}-${forbidden.verse_end}`, "references");
    }
    // 9
    const disclaimer = (block.value as { promise_disclaimer?: boolean }).promise_disclaimer;
    if (refs.some((r) => overlaps(r, GENESIS_50_20)) && disclaimer !== true) add(block.file, 9, "Gn 50:20 no Dia de perdão exige promise_disclaimer: true", "promise_disclaimer");
    // 14
    for (const field of audioFields(block.value)) add(block.file, 14, "conteúdo de perdão não tem áudio humano: \"Ouvir\" usa só a voz do aparelho", field);
  }
  // 11: identifiers that may reach the server never contain "perdao"
  const ids: [string, string, string][] = [[file, "id", lesson.id], ...screens.map((s, i): [string, string, string] => [file, `microlesson.screens.${i}.id`, s.id])];
  if (mission) ids.push([mission.file, "code", mission.value.code]);
  lesson.items.forEach((item, i) => {
    if (item.competency) ids.push([file, `items.${i}.competency`, item.competency]);
    if (item.source === "authored") ids.push([file, `items.${i}.id`, item.id]);
  });
  for (const [where, field, id] of ids) if (/perdao/i.test(id)) add(where, 11, `o identificador "${id}" pode ir ao servidor e não pode conter "perdao"`, field);
  // 12
  if (sliceDays.includes(lesson.day_number)) add(file, 12, `a Lição de perdão não entra na fatia (Dia ${lesson.day_number})`, "day_number");
  // 13
  if (optional) {
    const block = optional.value.block;
    if ((block.tradition === "judaica" || block.layer === "tradicao_judaica") && !block.review_domains.includes("jewish")) {
      add(optional.file, 13, "leitura da tradição judaica no Bloco do Dia de perdão exige o domínio jewish", "review_domains");
    }
  }
  return issues;
}
