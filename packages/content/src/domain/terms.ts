import { blockHash } from "./hash.ts";
import { error, warning, type Issue } from "./issues.ts";
import type { ParsedFile, UiSourceFile } from "./model.ts";
import type { Reviewer, TermEntry, Terms } from "./schemas.ts";

/**
 * Term lint (RN-58a): forbidden expressions over content text fields and interface strings, with the
 * co-occurrence rule (RN-88), the Unicode range rule (RN-87), restricted names (RN-94) and identifiers (RF-19).
 */

/** A piece of text the lint reads. */
export interface TextSegment {
  readonly scope: "content" | "ui";
  readonly file: string;
  readonly field?: string;
  readonly text: string;
  /** Content only: domains and hash of the block the text belongs to. */
  readonly blockDomains?: readonly string[];
  readonly blockHash?: string;
}

/** Keys whose values are identifiers, enums or metadata, never text shown to a person (RN-94 a). */
const NON_TEXT_KEYS = new Set([
  "id", "code", "ref", "kind", "path", "status", "regime", "tradition", "layer", "axes", "activity_kind", "item_type",
  "assessment_role", "source", "template", "competency", "review_domains", "reviews", "sensitive_flags", "topics",
  "sefirot_link", "node", "relation", "book", "mission", "optional_block", "block_hash", "input", "free_text_kind",
  "forgiveness_first_screen", "audio", "circle", "version", "level", "domain", "domains", "url", "source_url",
  "verified_at", "verified_by", "review_due_at", "number", "contact", "service", "evidence_level", "day_number",
  "slot", "short_slots", "answer", "reason_answer", "testament", "starts_at_slot", "boss_day", "treasure", "art",
  "guide", "speech_kind", "fact_ref",
]);

/** Content files that hold no learner-facing text. */
const NON_TEXT_FILES = [/^content\/lint\//, /^content\/reviewers\.yaml$/, /^content\/approvals\//, /^content\/review-config\.yaml$/, /\.json$/];

/** Lower case, without accents and apostrophes: the comparison form of every term rule. */
export function normalize(text: string): string {
  return text.normalize("NFD").replace(/\p{M}/gu, "").replace(/['’`´]/g, "").toLowerCase();
}

/** Minimal glob: `**` any depth, `*` inside one segment. */
function globMatch(glob: string, path: string): boolean {
  const pattern = glob
    .split("**")
    .map((part) => part.split("*").map((s) => s.replace(/[.+?^${}()|[\]\\]/g, "\\$&")).join("[^/]*"))
    .join(".*");
  return new RegExp(`^${pattern}$`).test(path);
}

/** Dotted field glob (`boss_frame.**`, `segments.*.title`) against a segment field (`boss_frame.screens.0.text`). */
function fieldMatch(glob: string, field: string | undefined): boolean {
  return field !== undefined && globMatch(glob.replaceAll(".", "/"), field.replaceAll(".", "/"));
}

/** Files and context the lint needs beyond the text: Days of a Trilha whose audience is exactly [adult]. */
export interface TermContext {
  readonly adultDayFiles: ReadonlySet<string>;
}

/** Whole-word, whitespace-tolerant regex of a phrase, to test against normalized text. */
export function phraseRegex(pattern: string): RegExp {
  const body = normalize(pattern)
    .split(/\s+/)
    .map((word) => word.replace(/[.+?^${}()|[\]\\*]/g, "\\$&"))
    .join("\\s+");
  return new RegExp(`(?<![\\p{L}\\p{N}_])${body}(?![\\p{L}\\p{N}_])`, "u");
}

function blockOf(data: unknown): { domains?: readonly string[]; hash?: string } {
  if (data === null || typeof data !== "object" || Array.isArray(data)) return {};
  const domains = (data as { review_domains?: unknown }).review_domains;
  return Array.isArray(domains) ? { domains: domains as string[], hash: blockHash(data) } : {};
}

/** Text fields of the content files (RN-94 a): every string value except identifiers, enums and metadata. */
export function contentSegments(files: readonly ParsedFile[]): TextSegment[] {
  const segments: TextSegment[] = [];
  for (const { path, data } of files) {
    if (NON_TEXT_FILES.some((re) => re.test(path))) continue;
    const walk = (node: unknown, field: string, block: { domains?: readonly string[]; hash?: string }) => {
      if (typeof node === "string") {
        segments.push({ scope: "content", file: path, field, text: node, ...(block.domains ? { blockDomains: block.domains } : {}), ...(block.hash ? { blockHash: block.hash } : {}) });
      } else if (Array.isArray(node)) {
        node.forEach((child, i) => walk(child, field ? `${field}.${i}` : String(i), blockOf(child).domains ? blockOf(child) : block));
      } else if (node !== null && typeof node === "object") {
        for (const [key, child] of Object.entries(node)) {
          if (!NON_TEXT_KEYS.has(key)) walk(child, field ? `${field}.${key}` : key, block);
        }
      }
    };
    walk(data, "", blockOf(data));
  }
  return segments;
}

const UI_ROOTS = [/^apps\/web\//, /^packages\/ui\//];
const SKIPPED_UI = [/\.(test|spec)\.[cm]?[jt]sx?$/, /(^|\/)(e2e|fixtures|__fixtures__|node_modules|\.next)\//];
const UI_ATTRIBUTE = /\b(aria-label|title|alt|placeholder)\s*=\s*(?:"([^"]*)"|'([^']*)'|\{\s*(?:"([^"]*)"|'([^']*)'|`([^`]*)`)\s*\})/g;
const JSX_TEXT = />([^<>{}]*\p{L}[^<>{}]*)</gu;
const JSX_STRING = /\{\s*(?:"([^"]+)"|'([^']+)'|`([^`$]+)`)\s*\}/g;
const STRING_LITERAL = /"((?:[^"\\\n]|\\.)*)"|'((?:[^'\\\n]|\\.)*)'|`((?:[^`\\$]|\\.)*)`/g;

/** True for files the interface lint reads: sources under apps/web and packages/ui, without tests and fixtures. */
export function isUiSource(path: string): boolean {
  return UI_ROOTS.some((re) => re.test(path)) && !SKIPPED_UI.some((re) => re.test(path)) && /\.(tsx|jsx|ts|js|json)$/.test(path);
}

/**
 * Interface text (RN-94 b): JSX text, aria-label/title/alt/placeholder values and every string of a UI strings
 * file (`*strings*.ts|json`). Identifiers and configuration keys are not interface text.
 */
export function uiSegments(files: readonly UiSourceFile[]): TextSegment[] {
  const segments: TextSegment[] = [];
  const push = (file: string, text: string | undefined) => {
    if (text && /\p{L}/u.test(text)) segments.push({ scope: "ui", file, text: text.trim() });
  };
  for (const { path, text } of files) {
    if (!isUiSource(path)) continue;
    if (/strings?\.(ts|json)$/.test(path)) {
      for (const m of text.matchAll(STRING_LITERAL)) push(path, m[1] ?? m[2] ?? m[3]);
      continue;
    }
    if (!/\.(tsx|jsx)$/.test(path)) continue;
    for (const m of text.matchAll(JSX_TEXT)) push(path, m[1]);
    for (const m of text.matchAll(JSX_STRING)) push(path, m[1] ?? m[2] ?? m[3]);
    for (const m of text.matchAll(UI_ATTRIBUTE)) push(path, m[2] ?? m[3] ?? m[4] ?? m[5] ?? m[6]);
  }
  return segments;
}

/** Code identifiers of interface files and keys of content files, for `identifier` entries (RF-19 CA1). */
function identifierHits(entry: TermEntry, ui: readonly UiSourceFile[], content: readonly ParsedFile[]): Issue[] {
  const wanted = new Set(entry.patterns ?? []);
  const issues: Issue[] = [];
  if (entry.scope !== "content") {
    for (const { path, text } of ui) {
      if (!isUiSource(path)) continue;
      for (const token of text.match(/[A-Za-z_$][\w$]*/g) ?? []) {
        if (wanted.has(token)) issues.push(error(path, entry.rule, `${entry.message} ("${token}")`));
      }
    }
  }
  if (entry.scope !== "ui") {
    for (const { path, data } of content) {
      if (NON_TEXT_FILES.some((re) => re.test(path))) continue;
      const walk = (node: unknown, field: string) => {
        if (Array.isArray(node)) node.forEach((child, i) => walk(child, `${field}.${i}`));
        else if (node !== null && typeof node === "object") {
          for (const [key, child] of Object.entries(node)) {
            const here = field ? `${field}.${key}` : key;
            if (wanted.has(key)) issues.push(error(path, entry.rule, `${entry.message} ("${key}")`, here));
            walk(child, here);
          }
        } else if (typeof node === "string" && wanted.has(node)) issues.push(error(path, entry.rule, `${entry.message} ("${node}")`, field));
      };
      walk(data, "");
    }
  }
  return issues;
}

function exceptionApplies(entry: TermEntry, segment: TextSegment, reviewers: readonly Reviewer[], context: TermContext): boolean {
  if (segment.scope !== "content") return false;
  return (entry.exceptions ?? []).some((exception) => {
    if (!globMatch(exception.path, segment.file)) return false;
    if (exception.fields && !exception.fields.some((glob) => fieldMatch(glob, segment.field))) return false;
    if (exception.adult_only && !context.adultDayFiles.has(segment.file)) return false;
    // RN-88: a co-occurrence exception is per block, so it must name the block_hash.
    if (entry.kind === "cooccurrence" && !exception.block_hash) return false;
    if (exception.block_hash && exception.block_hash !== segment.blockHash) return false;
    if (!entry.exceptions_require) return true;
    const signature = exception.signature;
    if (!signature || signature.domain !== entry.exceptions_require) return false;
    const reviewer = reviewers.find((r) => r.github === signature.reviewer && r.domains.includes(signature.domain));
    return Boolean(reviewer && !reviewer.revoked_at);
  });
}

function sentences(text: string): string[] {
  return text.split(/[.!?;\n]+/).filter((s) => s.trim().length > 0);
}

function quote(text: string): string {
  const flat = text.replace(/\s+/g, " ").trim();
  return flat.length > 80 ? `${flat.slice(0, 77)}...` : flat;
}

function entryApplies(entry: TermEntry, segment: TextSegment): boolean {
  if (entry.scope !== "both" && entry.scope !== segment.scope) return false;
  if (entry.paths && !entry.paths.some((glob) => globMatch(glob, segment.file))) return false;
  // Field scope (content only): the term is read only in the listed fields of the listed files.
  if (segment.scope === "content" && entry.content_fields) {
    return entry.content_fields.some((scope) => globMatch(scope.path, segment.file) && scope.fields.some((glob) => fieldMatch(glob, segment.field)));
  }
  return true;
}

/** An `adult_only` exception that points at a Day outside an adult-only Trilha fails (P2-1 of the content review). */
function adultOnlyExceptionIssues(entry: TermEntry, content: readonly ParsedFile[], context: TermContext): Issue[] {
  const issues: Issue[] = [];
  for (const exception of entry.exceptions ?? []) {
    if (!exception.adult_only) continue;
    for (const { path } of content) {
      if (!/^content\/days\//.test(path) || !globMatch(exception.path, path) || context.adultDayFiles.has(path)) continue;
      issues.push(error(path, entry.rule, `exceção de "${entry.id}" só vale em Trilha só de adultos; este Dia é de Trilha com Faixa de menor`));
    }
  }
  return issues;
}

function segmentHits(entry: TermEntry, segment: TextSegment, reviewers: readonly Reviewer[], context: TermContext): Issue[] {
  const report = entry.level === "warning" ? warning : error;
  const found = (detail: string) => [report(segment.file, entry.rule, `${entry.message}: "${detail}" em "${quote(segment.text)}"`, segment.field)];
  const text = normalize(segment.text);
  switch (entry.kind) {
    case "unicode_range": {
      const [from, to] = (entry.range ?? ["0000", "0000"]).map((hex) => Number.parseInt(hex, 16)) as [number, number];
      const char = [...segment.text].find((c) => c.codePointAt(0)! >= from && c.codePointAt(0)! <= to);
      if (!char) return [];
      if (segment.scope === "content" && entry.content_requires_jewish_domain && segment.blockDomains?.includes("jewish")) return [];
      return found(char);
    }
    case "phrase":
    case "restricted_names": {
      if (entry.kind === "restricted_names" && entry.allowed_paths?.some((glob) => globMatch(glob, segment.file))) return [];
      const hit = (entry.patterns ?? []).find((pattern) => phraseRegex(pattern).test(text));
      if (!hit || exceptionApplies(entry, segment, reviewers, context)) return [];
      return found(hit);
    }
    case "cooccurrence": {
      for (const sentence of sentences(text)) {
        const name = (entry.patterns ?? []).find((pattern) => phraseRegex(pattern).test(sentence));
        if (!name) continue;
        for (const word of entry.with ?? []) {
          if (!phraseRegex(word).test(sentence)) continue;
          const exceptable = entry.exceptable_with?.includes(word) && globMatch("content/jewish/**", segment.file);
          if (exceptable && exceptionApplies(entry, segment, reviewers, context)) continue;
          return found(`${name} + ${word}`);
        }
      }
      return [];
    }
    default:
      return [];
  }
}

/** Runs every entry of terms.yaml over content and interface. */
export function termIssues(
  terms: Terms,
  segments: readonly TextSegment[],
  ui: readonly UiSourceFile[],
  content: readonly ParsedFile[],
  reviewers: readonly Reviewer[],
  context: TermContext,
): Issue[] {
  const issues: Issue[] = [];
  for (const entry of terms.terms) {
    if (entry.kind === "identifier") {
      issues.push(...identifierHits(entry, ui, content));
      continue;
    }
    issues.push(...adultOnlyExceptionIssues(entry, content, context));
    for (const segment of segments) if (entryApplies(entry, segment)) issues.push(...segmentHits(entry, segment, reviewers, context));
  }
  return issues;
}
