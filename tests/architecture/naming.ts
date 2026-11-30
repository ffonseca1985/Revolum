/**
 * Name checks behind the I33 and RN-84 architecture tests. Pure functions: given a name (table, column, route,
 * segment, identifier), they return the forbidden term found, or null.
 */

/** Splits a name into lowercase words on snake_case, kebab-case, camelCase, PascalCase and separators. */
export function splitWords(name: string): string[] {
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map((word) => word.toLowerCase());
}

function containsSequence(words: string[], sequence: string[]): boolean {
  for (let i = 0; i + sequence.length <= words.length; i++) {
    if (sequence.every((s, j) => words[i + j] === s)) return true;
  }
  return false;
}

/** I33: currency terms, compared word by word (never as substrings). */
const I33_FORBIDDEN = ["wallet", "shop", "store", "product", "order", "purchase", "coin", "seed_balance"] as const;

/**
 * I33: returns the forbidden term in `name`, or null.
 * `restore` passes (its word is "restore", not "store"); `sort_order` fails (it has the word "order").
 * The plain plural (`orders`, `wallets`) fails too, so the rule has no obvious loophole.
 */
export function findI33Violation(name: string): string | null {
  const words = splitWords(name);
  for (const term of I33_FORBIDDEN) {
    const sequence = splitWords(term);
    const plural = [...sequence.slice(0, -1), `${sequence[sequence.length - 1]}s`];
    if (containsSequence(words, sequence) || containsSequence(words, plural)) return term;
  }
  return null;
}

/** RN-80: the closed list of Sefirot nodes. */
const SEFIROT_NODES = ["chochmah_binah", "daat", "chesed_gevurah", "tiferet", "netzach_hod", "yesod", "malchut"] as const;

/**
 * RN-84: returns the forbidden term in `name`, or null.
 * Any word containing `sefir` (sefirot, sefira...) fails; node names fail on word boundaries.
 */
export function findRn84Violation(name: string): string | null {
  const words = splitWords(name);
  const sefir = words.find((word) => word.includes("sefir"));
  if (sefir) return sefir;
  for (const node of SEFIROT_NODES) {
    if (containsSequence(words, splitWords(node))) return node;
  }
  return null;
}
