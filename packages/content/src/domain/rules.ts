import { getTemplate, isRetired } from "@evolum/items";
import { error, warning, type Issue } from "./issues.ts";
import { dayFolder, dayKey, optionalBlockKey, templateKey, type ContentModel, type Located, type ParsedFile } from "./model.ts";
import { anyCovers, collectReferences, covers, overlaps, ref, versesOf } from "./references.ts";
import type { Day, LessonDay, Mission, Reference, Story } from "./schemas.ts";
import { CHECKLIST_TOPICS, EDITORIAL_CHECKLIST_KEYS, FORGIVENESS_TOPIC, MIRACLE_TOPICS, TEMPLATE_LEVELS } from "./vocabulary.ts";

/** RN-50: promise texts that are read and discussed, never as "Deus promete isso a você". */
const PROMISE_TEXTS = ["GEN 50:20", "JOS 1:9", "JDG 6:12", "1SA 1:17", "RUT 2:12", "JER 29:11", "PHP 4:13", "2KI 4:1-7", "2KI 20:6", "JOB 42:10", "MAL 3:10"].map(ref);

/** RN-51: the verse needs its context in the same block. */
const CONTEXT_RULES: { verse: Reference; needs: Reference; label: string }[] = [
  { verse: ref("ROM 12:2"), needs: ref("ROM 12:1"), label: "Rm 12:2 só aparece com 12:1" },
  { verse: ref("JER 29:11"), needs: ref("JER 29:10"), label: "Jr 29:11 só aparece com 29:10" },
  { verse: ref("PHP 4:13"), needs: ref("PHP 4:11-12"), label: "Fp 4:13 só aparece com 4:11-12" },
];

/** I1: no field may gate content behind money, currency or performance. */
const GATE_KEYS = /^(locked|lock|unlock\w*|price|paywall|premium|requires_xp|min_xp|xp_cost|cost_xp|unlock_after)$/;

/** Walks a value and reports keys that look like a gate (I1). */
export function gateIssues(files: readonly ParsedFile[]): Issue[] {
  const issues: Issue[] = [];
  for (const { path, data } of files) {
    if (path.startsWith("content/lint/")) continue;
    const walk = (node: unknown, field: string) => {
      if (Array.isArray(node)) node.forEach((child, i) => walk(child, `${field}.${i}`));
      else if (node !== null && typeof node === "object") {
        for (const [key, child] of Object.entries(node)) {
          const here = field ? `${field}.${key}` : key;
          if (GATE_KEYS.test(key)) issues.push(error(path, "I1", "nenhum conteúdo é bloqueado por dinheiro, moeda ou desempenho: campo de bloqueio não existe", here));
          walk(child, here);
        }
      }
    };
    walk(data, "");
  }
  return issues;
}

/** RN-51: book codes come from books.yaml; ranges go forward. */
export function referenceIssues(files: readonly ParsedFile[], model: ContentModel): Issue[] {
  if (!model.books) return [];
  const codes = new Set(model.books.books.map((book) => book.code));
  const issues: Issue[] = [];
  for (const { path, data } of files) {
    for (const reference of collectReferences(data)) {
      if (!codes.has(reference.book)) {
        issues.push(error(path, "RN-51", `código de livro desconhecido: ${reference.book} (lista fechada em content/sources/books.yaml)`, "references"));
      }
      const end = reference.chapter_end ?? reference.chapter;
      if (end < reference.chapter || (end === reference.chapter && (reference.verse_end ?? reference.verse_start) < reference.verse_start)) {
        issues.push(error(path, "RN-51", `intervalo invertido em ${reference.book} ${reference.chapter}:${reference.verse_start}`, "references"));
      }
    }
  }
  return issues;
}

/** RN-50 and RN-51 on one block. */
export function promiseIssues(file: string, block: { references?: readonly Reference[]; topics: readonly string[]; promise_disclaimer?: boolean }, value: unknown): Issue[] {
  const issues: Issue[] = [];
  const refs = collectReferences(value);
  const citesPromise = PROMISE_TEXTS.some((promise) => refs.some((r) => overlaps(r, promise)));
  const narratesMiracle = block.topics.some((topic) => MIRACLE_TOPICS.includes(topic));
  if ((citesPromise || narratesMiracle) && block.promise_disclaimer !== true) {
    issues.push(error(file, "RN-50", "bloco que cita texto-promessa ou narra milagre de cura ou provisão precisa de promise_disclaimer: true", "promise_disclaimer"));
  }
  for (const rule of CONTEXT_RULES) {
    if (refs.some((r) => covers(r, { book: rule.verse.book, chapter: rule.verse.chapter, verse: rule.verse.verse_start }))) {
      if (!versesOf(rule.needs).every((verse) => anyCovers(refs, verse))) issues.push(error(file, "RN-51", rule.label, "references"));
    }
  }
  return issues;
}

/** RN-56: topics come from the closed list of content/topics.yaml. */
export function topicIssues(file: string, topics: readonly string[], model: ContentModel): Issue[] {
  if (model.topics.size === 0) return [];
  return topics.filter((topic) => !model.topics.has(topic)).map((topic) => error(file, "RN-56", `tema desconhecido: ${topic} (lista fechada em content/topics.yaml)`, "topics"));
}

/** RN-25, §9.1, RF-10 CA1, RN-55 and the item references of a lesson. */
export function lessonIssues(day: Located<LessonDay>, model: ContentModel): Issue[] {
  const { file, value: lesson } = day;
  const issues: Issue[] = [];
  const knowledge = lesson.items.filter((item) => item.activity_kind === "knowledge");
  const discernment = lesson.items.filter((item) => item.activity_kind === "discernment");
  if (knowledge.length < 3 || knowledge.length > 5) {
    issues.push(error(file, "RN-25", `a Lição tem ${knowledge.length} Itens knowledge; o mínimo é 3 e o máximo é 5`, "items"));
  }
  if (discernment.length > 1) issues.push(error(file, "RN-25", `a Lição tem ${discernment.length} Itens discernment; o máximo é 1`, "items"));

  const slots = lesson.items.map((item) => item.slot);
  if (new Set(slots).size !== slots.length) issues.push(error(file, "schema", "slots repetidos", "items"));
  const knowledgeSlots = new Set(knowledge.map((item) => item.slot));
  // §9.5: the short version of a Guardião is the Aquecimento (every pre/post slot) plus 2 knowledge Items of the frame.
  const warmUp = lesson.boss_frame ? lesson.items.filter((item) => (item.assessment_role ?? "none") !== "none").map((item) => item.slot) : [];
  const shortFrame = lesson.short_slots.filter((slot) => !warmUp.includes(slot));
  const shortOk =
    new Set(lesson.short_slots).size === lesson.short_slots.length &&
    warmUp.every((slot) => lesson.short_slots.includes(slot)) &&
    shortFrame.length === 2 &&
    shortFrame.every((slot) => knowledgeSlots.has(slot));
  if (!shortOk) {
    const message = lesson.boss_frame
      ? "no Guardião, short_slots lista todos os slots do Aquecimento (pre ou post) e mais 2 slots distintos de Itens knowledge da moldura (§9.5)"
      : "short_slots lista 2 slots distintos de Itens knowledge da Lição (versão de 3 minutos)";
    issues.push(error(file, "RF-10", message, "short_slots"));
  }
  if (new Set(lesson.microlesson.screens.map((s) => s.id)).size !== lesson.microlesson.screens.length) {
    issues.push(error(file, "schema", "ids de tela repetidos", "microlesson.screens"));
  }
  lesson.microlesson.screens.forEach((screen, index) => {
    if ((screen.kind ?? "text") === "text" && !screen.text) issues.push(error(file, "schema", "tela de texto sem text", `microlesson.screens.${index}.text`));
  });

  lesson.items.forEach((item, index) => {
    const field = `items.${index}`;
    if (item.activity_kind === "knowledge" && !item.competency) {
      issues.push(error(file, "RN-56", "todo Item de knowledge da Lição pertence a uma Competência", `${field}.competency`));
    }
    if (item.competency && !model.competencies.has(item.competency)) {
      issues.push(error(file, "RN-56", `Competência desconhecida: ${item.competency} (content/competencies.yaml)`, `${field}.competency`));
    }
    if (item.source === "template") {
      const meta = model.templates.get(templateKey(item.template.code, item.template.version))?.value;
      if (isRetired(item.template.code, item.template.version)) {
        issues.push(error(file, "RN-34a", `Template ${item.template.code} versão ${item.template.version} foi retirado: aponte o Dia para a versão vigente`, `${field}.template`));
      }
      if (!meta) {
        issues.push(error(file, "RN-34a", `Template ${item.template.code} versão ${item.template.version} não existe em content/templates/meta.yaml`, `${field}.template`));
      } else {
        if (item.activity_kind !== "knowledge") issues.push(error(file, "RN-25", "Item gerado é sempre knowledge", `${field}.activity_kind`));
        if (meta.item_type !== item.item_type) issues.push(error(file, "RN-34a", `o Template gera ${meta.item_type}, não ${item.item_type}`, `${field}.item_type`));
        if (item.competency !== meta.competency) issues.push(error(file, "RN-34a", `o Template pertence à Competência ${meta.competency}`, `${field}.competency`));
      }
    }
  });

  const needsChecklist = lesson.regime === "ethos" || lesson.topics.some((topic) => CHECKLIST_TOPICS.includes(topic));
  if (needsChecklist) {
    for (const key of EDITORIAL_CHECKLIST_KEYS) {
      if (!lesson.editorial_checklist?.[key]) {
        issues.push(error(file, "RN-55", `falta a resposta "${key}" do checklist editorial (sim + justificativa)`, `editorial_checklist.${key}`));
      }
    }
  }
  return issues;
}

/** RN-36, RN-37 and the link between a Day and its Mission (RN-39). */
export function missionIssues(mission: Located<Mission>): Issue[] {
  const { file, value } = mission;
  const issues: Issue[] = [];
  if (value.main.requires_contact && (!value.variants.solo || value.variants.solo.requires_contact)) {
    issues.push(error(file, "RN-36", "Missão \"com alguém\" precisa de uma Variante solitária explícita (variants.solo, sem contato)", "variants.solo"));
  }
  const aboutForgiveness = value.topics.includes(FORGIVENESS_TOPIC);
  if (aboutForgiveness && value.unsent_only !== true) {
    issues.push(error(file, "RN-37", "Missão sobre perdão ou sobre o próprio erro só existe como carta não enviada (unsent_only: true)", "unsent_only"));
  }
  if (value.unsent_only) {
    if (value.main.requires_contact || value.variants.solo?.requires_contact) {
      issues.push(error(file, "RN-37", "carta não enviada nunca exige contato", "main.requires_contact"));
    }
    if (!value.letter) issues.push(error(file, "RN-37", "Missão unsent_only precisa do campo letter (carta não enviada)", "letter"));
  }
  return issues;
}

/** I21 on the raw file, so a missing Variante sem custo names the invariant. */
export function noCostVariantIssues(files: readonly ParsedFile[]): Issue[] {
  const issues: Issue[] = [];
  for (const { path, data } of files) {
    if (!path.startsWith("content/missions/")) continue;
    const variant = (data as { variants?: { no_cost?: Record<string, unknown> } } | null)?.variants?.no_cost;
    if (!variant) {
      issues.push(error(path, "I21", "toda Missão tem Variante sem custo (variants.no_cost)", "variants.no_cost"));
      continue;
    }
    for (const flag of ["costs_money", "leaves_home", "requires_contact"]) {
      if (variant[flag] !== false) issues.push(error(path, "I21", `a Variante sem custo precisa de ${flag}: false`, `variants.no_cost.${flag}`));
    }
  }
  return issues;
}

/** RF-17 CA7 on the raw file: every story has its key verse. */
export function keyVersePresenceIssues(files: readonly ParsedFile[]): Issue[] {
  return files
    .filter(({ path, data }) => path.startsWith("content/stories/") && !(data as { key_verse?: unknown } | null)?.key_verse)
    .map(({ path }) => error(path, "RF-17", "História sem key_verse (Versículo-chave obrigatório)", "key_verse"));
}

/** RF-17 CA7 and RN-53 on a valid story. */
export function storyIssues(file: string, story: Story, model: ContentModel): Issue[] {
  const issues: Issue[] = [];
  const kv = story.key_verse;
  const inside = story.references.some((r) => covers(r, { book: kv.reference.book, chapter: kv.reference.chapter, verse: kv.reference.verse_start }));
  if (!inside) issues.push(error(file, "RF-17", "o key_verse precisa estar dentro do intervalo de references[] da História", "key_verse.reference"));
  if (!kv.adapted) {
    const source = kv.source ? model.sources.get(kv.source) : undefined;
    if (!source || source.license.status !== "granted" || !source.license.public_pack_distribution) {
      issues.push(error(file, "RN-53", "texto bíblico literal sem licença que permita pack público: use redação própria com adapted: true", "key_verse"));
    }
  }
  return issues;
}

/** True when every Faixa of the Trilha is adult: no minor band in `audience`. */
const isAdultPath = (model: ContentModel, code: unknown) => {
  const audience = typeof code === "string" ? model.paths.get(code)?.value.audience : undefined;
  return audience !== undefined && audience.every((band) => band === "adult");
};

/**
 * RN-63 / I12: free-text fields only from the allowed list, each in its place: the open answer only on Day 1 of an
 * adult Trilha (a content rule, not a file path: J3), Fechar o dia only in close-day blocks, the unsent letter only
 * in an unsent_only mission.
 */
export function freeTextIssues(files: readonly ParsedFile[], model: ContentModel): Issue[] {
  const issues: Issue[] = [];
  const allowedIn: Record<string, (path: string, root: Record<string, unknown>) => boolean> = {
    day1_open_answer: (path, root) => path.startsWith("content/days/") && root.day_number === 1 && isAdultPath(model, root.path),
    close_day: (path) => path.startsWith("content/close-day/"),
    unsent_letter: (path, root) => path.startsWith("content/missions/") && root.unsent_only === true,
  };
  for (const { path, data } of files) {
    if (data === null || typeof data !== "object") continue;
    const root = data as Record<string, unknown>;
    const walk = (node: unknown, field: string) => {
      if (Array.isArray(node)) node.forEach((child, i) => walk(child, `${field}.${i}`));
      else if (node !== null && typeof node === "object") {
        const record = node as Record<string, unknown>;
        if ("input" in record || "free_text_kind" in record) {
          const kind = String(record.free_text_kind);
          const ok = record.input === "free_text" && kind in allowedIn && allowedIn[kind]!(path, root);
          if (!ok) issues.push(error(path, "RN-63", `campo de texto livre não permitido aqui (${kind}); só resposta aberta do Dia 1, Fechar o dia e carta não enviada (I12)`, field || undefined));
        }
        for (const [key, child] of Object.entries(record)) walk(child, field ? `${field}.${key}` : key);
      }
    };
    walk(data, "");
  }
  return issues;
}

/** Cross references of a Day: Trilha and its folder, mission, optional block, circle; one file per Day of a Trilha. */
export function dayLinkIssues(model: ContentModel): Issue[] {
  const issues: Issue[] = [];
  const byKey = new Map<string, Located<Day>[]>();
  for (const day of model.days) {
    const { file, value } = day;
    const key = dayKey(value.path, value.day_number);
    byKey.set(key, [...(byKey.get(key) ?? []), day]);
    const path = model.paths.get(value.path)?.value;
    if (!path) issues.push(error(file, "RF-36", `Trilha desconhecida: ${value.path} (content/paths/)`, "path"));
    else if (value.day_number > path.day_count) issues.push(error(file, "RF-36", `a Trilha ${path.code} tem ${path.day_count} Dias`, "day_number"));
    if (dayFolder(file) !== value.path) issues.push(error(file, "RF-36", `o Dia é da Trilha ${value.path}: o arquivo fica em content/days/${value.path}/`, "path"));
    const mission = model.missions.get(value.mission);
    if (!mission) issues.push(error(file, "RN-39", `Missão não encontrada: ${value.mission} (content/missions/)`, "mission"));
    else if (mission.value.day_number !== value.day_number) issues.push(error(file, "RN-39", `a Missão ${value.mission} é do Dia ${mission.value.day_number}`, "mission"));
    if (value.optional_block && !model.optionalBlocks.has(optionalBlockKey(value.optional_block.kind, value.optional_block.ref))) {
      issues.push(error(file, "RF-36", `Bloco opcional não encontrado: ${value.optional_block.kind} ${value.optional_block.ref}`, "optional_block"));
    }
    if (value.kind === "rest" && value.circle && !model.circles.has(value.circle)) issues.push(error(file, "RF-36", `Círculo não encontrado: ${value.circle}`, "circle"));
  }
  for (const days of byKey.values()) {
    const substitutes = days.filter((d) => d.value.forgiveness_substitute);
    const regular = days.filter((d) => !d.value.forgiveness_substitute);
    const pairOk = days.length === 2 && substitutes.length === 1 && regular[0]?.value.topics.includes(FORGIVENESS_TOPIC);
    if (days.length > 1 && !pairOk) {
      const { path, day_number } = days[0]!.value;
      issues.push(error(days[1]!.file, "RF-36", `há mais de um arquivo para o Dia ${day_number} da Trilha ${path} (só a Lição de perdão tem substituto, RN-105)`, "day_number"));
    }
    for (const substitute of substitutes) {
      if (substitute.value.kind !== "lesson" || substitute.value.regime !== "techne") {
        issues.push(error(substitute.file, "RN-105", "o substituto da Lição de perdão é uma Lição de techne", "forgiveness_substitute"));
      }
    }
  }
  return issues;
}

/** RN-111: words that tie a Trilha code to an age. Compared without accents, as substrings. */
const AGE_WORDS = ["crianca", "infantil", "jovem", "teen", "kid", "child", "adulto", "adult"];

/**
 * Rules of the Trilha file. RN-111: the code goes to no URL, but it names folders and pack fields, so it never says an
 * age: no digit at all (an age range like "9-11" is the risk) and none of the age words. RN-115: the Trechos cover
 * 1..day_count in order, without gap or repetition; a `boss_day` is the last Day of its Trecho and brings a `treasure`.
 */
export function pathIssues(model: ContentModel): Issue[] {
  const issues: Issue[] = [];
  for (const { file, value } of model.paths.values()) {
    if (file !== `content/paths/${value.code}.yaml`) {
      issues.push(error(file, "RF-36", `o arquivo da Trilha ${value.code} chama content/paths/${value.code}.yaml`, "code"));
    }
    const plain = value.code.normalize("NFD").replace(/\p{Diacritic}/gu, "");
    if (/\d/.test(plain)) issues.push(error(file, "RN-111", `o código da Trilha não tem número (idade não aparece em código): ${value.code}`, "code"));
    const word = AGE_WORDS.find((w) => plain.includes(w));
    if (word) issues.push(error(file, "RN-111", `o código da Trilha não diz idade ("${word}"): ${value.code}`, "code"));

    let next = 1;
    const ids = new Set<string>();
    value.segments.forEach((segment, index) => {
      const field = `segments.${index}`;
      const [first, last] = segment.days;
      if (ids.has(segment.id)) issues.push(error(file, "RN-115", `id de Trecho repetido: ${segment.id}`, `${field}.id`));
      ids.add(segment.id);
      if (last < first) issues.push(error(file, "RN-115", `o Trecho ${segment.id} vai do Dia ${first} ao Dia ${last}: intervalo invertido`, `${field}.days`));
      if (first > next) issues.push(error(file, "RN-115", `buraco entre os Trechos: os Dias ${next} a ${first - 1} não estão em nenhum Trecho`, `${field}.days`));
      if (first < next) issues.push(error(file, "RN-115", `Trechos repetem Dias: o Dia ${first} já está num Trecho anterior`, `${field}.days`));
      if (segment.boss_day !== undefined) {
        if (segment.boss_day !== last) issues.push(error(file, "RN-115", `o Guardião do Trecho ${segment.id} é o último Dia do Trecho (${last}), não o Dia ${segment.boss_day}`, `${field}.boss_day`));
        if (!segment.treasure) issues.push(error(file, "RN-115", `Trecho com Guardião precisa de treasure`, `${field}.treasure`));
      } else if (segment.treasure) {
        issues.push(error(file, "RN-115", "treasure só existe em Trecho com Guardião (boss_day)", `${field}.treasure`));
      }
      next = Math.max(next, last + 1);
    });
    if (next - 1 !== value.day_count) {
      issues.push(error(file, "RN-115", `os Trechos cobrem os Dias 1 a ${next - 1}, mas a Trilha tem ${value.day_count} Dias`, "segments"));
    }
  }
  return issues;
}

/** RN-34a: Templates used or declared appear in content/templates/lock.json (written by @evolum/items, E3). */
export function templateLockIssues(model: ContentModel): Issue[] {
  const declared = [...model.templates.values()].map((t) => templateKey(t.value.code, t.value.version));
  if (model.lock === undefined) {
    return declared.length === 0 ? [] : [warning("content/templates/lock.json", "RN-34a", "lock.json não existe ainda (E3): a checagem cruzada dos Templates foi pulada")];
  }
  const locked = lockedTemplates(model.lock);
  return [...model.templates.values()]
    .filter((t) => !locked.has(templateKey(t.value.code, t.value.version)))
    .map((t) => error(t.file, "RN-34a", `Template ${t.value.code} versão ${t.value.version} não está em content/templates/lock.json`, "templates"));
}

/** RN-136: the level declared in meta.yaml is the level of the Template registered in @evolum/items with the same code@version. */
export function templateLevelIssues(model: ContentModel): Issue[] {
  const issues: Issue[] = [];
  for (const { file, value } of model.templates.values()) {
    const registered = getTemplate(value.code, value.version);
    if (registered && registered.level !== value.level) {
      issues.push(
        error(
          file,
          "RN-136",
          `o nível de ${value.code} versão ${value.version} é ${value.level} aqui, mas o Template registrado em @evolum/items é ${registered.level}: os dois precisam ser iguais`,
          "templates",
        ),
      );
    }
  }
  return issues;
}

/** RN-136 (Revisão 3.1 §3.3): Template levels each Dificuldade may use. [H, rever em P9] */
const DIFFICULTY_LEVELS: Record<number, readonly [string, string]> = { 1: ["Nm", "N1"], 2: ["N0", "N3"], 3: ["N2", "N6"] };

/**
 * RN-136: every generated teaching slot (`assessment_role: none`) of a Day uses a Template level inside the range of
 * its Trilha's Dificuldade. Slots `pre` and `post` are the fixed measuring instrument, N0 to N4, and stay outside the
 * range (p adendo-2 §4.4); they remain under ⊇ (RN-128), RN-33 and RN-143.
 */
export function difficultyLevelIssues(model: ContentModel): Issue[] {
  const issues: Issue[] = [];
  const rank = (level: string) => TEMPLATE_LEVELS.indexOf(level as (typeof TEMPLATE_LEVELS)[number]);
  for (const { file, value: day } of model.days) {
    const path = model.paths.get(day.path)?.value;
    const range = path ? DIFFICULTY_LEVELS[path.difficulty] : undefined;
    if (!path || !range || day.kind !== "lesson") continue;
    day.items.forEach((item, index) => {
      if (item.source !== "template" || (item.assessment_role ?? "none") !== "none") return;
      const level = model.templates.get(templateKey(item.template.code, item.template.version))?.value.level;
      if (level && (rank(level) < rank(range[0]) || rank(level) > rank(range[1]))) {
        issues.push(
          error(
            file,
            "RN-136",
            `a Trilha ${path.code} tem Dificuldade ${path.difficulty} (níveis ${range[0]} a ${range[1]}), mas ${item.template.code} versão ${item.template.version} é ${level}`,
            `items.${index}.template`,
          ),
        );
      }
    });
  }
  return issues;
}

/** Reads `code@version` pairs from lock.json, whatever its exact shape: keys "code@version", {code, version} entries or {code: {version: hash}}. */
function lockedTemplates(lock: unknown): Set<string> {
  const found = new Set<string>();
  const walk = (node: unknown, parentKey?: string) => {
    if (Array.isArray(node)) node.forEach((child) => walk(child));
    else if (node !== null && typeof node === "object") {
      const record = node as Record<string, unknown>;
      if (typeof record.code === "string" && (typeof record.version === "number" || typeof record.version === "string")) {
        found.add(templateKey(record.code, Number(record.version)));
      }
      for (const [key, child] of Object.entries(record)) {
        const at = /^([a-z0-9_]+)@(\d+)$/.exec(key);
        if (at) found.add(templateKey(at[1]!, Number(at[2])));
        if (parentKey && /^v?\d+$/.test(key) && /^[a-z0-9_]+$/.test(parentKey)) found.add(templateKey(parentKey, Number(key.replace("v", ""))));
        walk(child, key);
      }
    }
  };
  walk(lock);
  return found;
}
