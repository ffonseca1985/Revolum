import { error, type Issue } from "./issues.ts";
import type { ContentModel } from "./model.ts";
import { normalize, phraseRegex } from "./terms.ts";

/**
 * Jornada da porta à volta para Casa (Revisão 3.2.2).
 * - RN-161: a destination is a capability in life: at most 10 words, never "ser", "vencer" or "dominar".
 * - RN-177: a Trecho has an `arc` (at most 5 words), an optional `place` (at most 4 words) and an optional destination.
 * - RN-178 (I62): no religious source on a plate. The fields a door, a phase header, a Região card or a Tesouro title
 *   show never carry a book name or abbreviation, a `chapter:verse` reference, the name of a figure, a tradition term
 *   (content/lint/tradition-terms.yaml) or a name starting with "Casa da/de/do/das/dos" (Casa is the centre of the Mapa).
 */

const words = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

const DESTINATION_MAX_WORDS = 10;
const PLACE_MAX_WORDS = 4;
const ARC_MAX_WORDS = 5;
/** RN-161: verbs of victory or identity, never a capability. */
const DESTINATION_FORBIDDEN = ["ser", "vencer", "dominar"] as const;
const REFERENCE = /\d+\s*:\s*\d+/;
const HOUSE_PREFIX = /^casa\s+(da|de|do|das|dos)\b/;

/** RN-161 over one destination text. */
function destinationIssues(file: string, field: string, text: string): Issue[] {
  const issues: Issue[] = [];
  if (words(text) > DESTINATION_MAX_WORDS) issues.push(error(file, "RN-161", `destino com mais de ${DESTINATION_MAX_WORDS} palavras: "${text}"`, field));
  const hit = DESTINATION_FORBIDDEN.find((verb) => phraseRegex(verb).test(normalize(text)));
  if (hit) issues.push(error(file, "RN-161", `destino diz "${hit}": escreva uma capacidade na vida, não vitória nem identidade`, field));
  return issues;
}

/** RN-161 and RN-177 over every Trilha: word limits of place, arc and destination. */
export function segmentIssues(model: ContentModel): Issue[] {
  const issues: Issue[] = [];
  for (const { file, value: path } of model.paths.values()) {
    if (path.world?.destination) issues.push(...destinationIssues(file, "world.destination", path.world.destination));
    path.segments.forEach((segment, index) => {
      const at = `segments.${index}`;
      if (segment.place && words(segment.place) > PLACE_MAX_WORDS) {
        issues.push(error(file, "RN-177", `lugar do Trecho com mais de ${PLACE_MAX_WORDS} palavras: "${segment.place}"`, `${at}.place`));
      }
      if (words(segment.arc) > ARC_MAX_WORDS) issues.push(error(file, "RN-177", `arco do Trecho com mais de ${ARC_MAX_WORDS} palavras: "${segment.arc}"`, `${at}.arc`));
      if (segment.destination) issues.push(...destinationIssues(file, `${at}.destination`, segment.destination));
    });
  }
  return issues;
}

/**
 * Book names that are also everyday Portuguese words. They, and every abbreviation ("Os", "Na", "At", "Is"), count as a
 * source only when a chapter number follows ("Atos 2", "Lc 10"): "Números do mês" is a plate, "Números 6" is not.
 */
const AMBIGUOUS_BOOK_NAMES = new Set(["numeros", "atos", "juizes", "reis", "proverbios", "lamentacoes", "judas"]);

const escape = (text: string) => text.replace(/[.+?^${}()|[\]\\*]/g, "\\$&");

/** "Lc" → /lc\s*\d/ over normalized text, whole word on the left. */
function withChapter(term: string): RegExp {
  return new RegExp(`(?<![\\p{L}\\p{N}_])${escape(normalize(term))}\\s*\\d`, "u");
}

/** The forbidden patterns of RN-178 a, c and d, as regexes over normalized text, each with a readable label. */
function plateTerms(model: ContentModel): { label: string; regex: RegExp }[] {
  const books = (model.books?.books ?? []).flatMap((book) => {
    const name = AMBIGUOUS_BOOK_NAMES.has(normalize(book.name)) ? { label: book.name, regex: withChapter(book.name) } : { label: book.name, regex: phraseRegex(book.name) };
    return [name, { label: book.abbr, regex: withChapter(book.abbr) }];
  });
  /** RN-178 c: figures of faith (I59). Philosophers may name a plate; a biblical or Jewish figure never. */
  const figures = [...model.figures.values()].filter((f) => f.value.tradition !== "filosofia").map((f) => ({ label: f.value.name, regex: phraseRegex(f.value.name) }));
  const traditions = (model.traditionTerms?.value.terms ?? []).map((label) => ({ label, regex: phraseRegex(label) }));
  return [...books, ...figures, ...traditions];
}

/** RN-178 (I62): the lint of the plate fields. */
export function plateIssues(model: ContentModel): Issue[] {
  const terms = plateTerms(model);
  const issues: Issue[] = [];
  const check = (file: string, field: string, text: string, what: string) => {
    const plain = normalize(text);
    if (REFERENCE.test(text)) issues.push(error(file, "RN-178", `${what} com referência de fonte ("${text}"): a fonte fica dentro do Dia`, field));
    const hit = terms.find((term) => term.regex.test(plain));
    if (hit) issues.push(error(file, "RN-178", `${what} com fonte, figura ou tradição: "${hit.label}" em "${text}"`, field));
    if (HOUSE_PREFIX.test(plain)) issues.push(error(file, "RN-178", `${what} começa com "Casa …": Casa é só o centro do Mapa`, field));
  };
  for (const { file, value: path } of model.paths.values()) {
    check(file, "title", path.title, "nome da Região");
    if (path.world?.destination) check(file, "world.destination", path.world.destination, "destino da Região");
    path.segments.forEach((segment, index) => {
      if (segment.place) check(file, `segments.${index}.place`, segment.place, "lugar do Trecho");
      check(file, `segments.${index}.arc`, segment.arc, "arco do Trecho");
      if (segment.destination) check(file, `segments.${index}.destination`, segment.destination, "destino do Trecho");
    });
  }
  for (const { file, value: day } of model.days) check(file, "title", day.title, "título do Dia");
  for (const { file, value: treasure } of model.treasures.values()) check(file, "name", treasure.name, "nome do Tesouro");
  return issues;
}
