import type { Books, Reference } from "./schemas.ts";

/** A verse position: book, chapter, verse. */
interface Verse {
  readonly book: string;
  readonly chapter: number;
  readonly verse: number;
}

const OPEN_END = Number.MAX_SAFE_INTEGER;

function bounds(ref: Reference): { from: [number, number]; to: [number, number] } {
  const from: [number, number] = [ref.chapter, ref.verse_start];
  if (ref.chapter_end !== undefined && ref.chapter_end !== ref.chapter) {
    return { from, to: [ref.chapter_end, ref.verse_end ?? OPEN_END] };
  }
  return { from, to: [ref.chapter, ref.verse_end ?? ref.verse_start] };
}

const before = (a: [number, number], b: [number, number]) => a[0] < b[0] || (a[0] === b[0] && a[1] <= b[1]);

/** True when `ref` includes the verse. */
export function covers(ref: Reference, verse: Verse): boolean {
  if (ref.book !== verse.book) return false;
  const { from, to } = bounds(ref);
  const point: [number, number] = [verse.chapter, verse.verse];
  return before(from, point) && before(point, to);
}

/** True when any reference of the list includes the verse. */
export function anyCovers(refs: readonly Reference[], verse: Verse): boolean {
  return refs.some((ref) => covers(ref, verse));
}

/** True when the two references share at least one verse. */
export function overlaps(a: Reference, b: Reference): boolean {
  if (a.book !== b.book) return false;
  const x = bounds(a);
  const y = bounds(b);
  return before(x.from, y.to) && before(y.from, x.to);
}

/** "Gênesis 12:1-4", "Gênesis 42:6–45:15", "Salmos 46:10". Generated from the structure (RN-51). */
export function displayReference(ref: Reference, books: Books): string {
  const name = books.books.find((book) => book.code === ref.book)?.name ?? ref.book;
  const { from, to } = bounds(ref);
  if (to[0] !== from[0]) {
    const end = to[1] === OPEN_END ? `${to[0]}` : `${to[0]}:${to[1]}`;
    return `${name} ${from[0]}:${from[1]}–${end}`;
  }
  return from[1] === to[1] ? `${name} ${from[0]}:${from[1]}` : `${name} ${from[0]}:${from[1]}-${to[1]}`;
}

/** Parses the short notation used by rule tables: "ROM 12:2", "2KI 4:1-7", "PHP 4:11-12". */
export function ref(notation: string): Reference {
  const match = /^([1-3A-Z][A-Z]{2}) (\d+):(\d+)(?:-(\d+))?$/.exec(notation);
  if (!match) throw new Error(`bad reference notation: ${notation}`);
  const [, book, chapter, start, end] = match;
  const base = { book: book!, chapter: Number(chapter), verse_start: Number(start) };
  return end === undefined ? base : { ...base, verse_end: Number(end) };
}

/** First verse of a reference, as a Verse. */
function firstVerse(reference: Reference): Verse {
  return { book: reference.book, chapter: reference.chapter, verse: reference.verse_start };
}

/** Every verse of a single-chapter reference (rule tables only use those). */
export function versesOf(reference: Reference): Verse[] {
  const end = reference.verse_end ?? reference.verse_start;
  const verses: Verse[] = [];
  for (let verse = reference.verse_start; verse <= end; verse++) verses.push({ book: reference.book, chapter: reference.chapter, verse });
  return verses;
}

/** Collects every `{book, chapter, verse_start}` object found anywhere in a parsed YAML value. */
export function collectReferences(value: unknown): Reference[] {
  const found: Reference[] = [];
  const walk = (node: unknown) => {
    if (Array.isArray(node)) node.forEach(walk);
    else if (node !== null && typeof node === "object") {
      const record = node as Record<string, unknown>;
      if (typeof record.book === "string" && typeof record.chapter === "number" && typeof record.verse_start === "number") {
        found.push(record as unknown as Reference);
      } else Object.values(record).forEach(walk);
    }
  };
  walk(value);
  return found;
}
