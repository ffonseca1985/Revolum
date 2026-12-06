/**
 * Hash lock of published templates (RN-34a). content/templates/lock.json pins, for each "code@version":
 * - sourceSha256: the template file's code (line endings normalized);
 * - outputSha256: the instances it generates for fixed seeds, so a change in a shared helper is caught too.
 * Node-only: used by the lock test and by write-template-lock.ts, never by the engine itself.
 */
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import type { Template } from "../src/template.ts";

const REPO_ROOT = path.resolve(import.meta.dirname, "../../..");
export const LOCK_FILE = path.join(REPO_ROOT, "content/templates/lock.json");
const TEMPLATES_DIR = "packages/items/src/templates";

/** Seeds whose instances are fingerprinted: 0..31, 2^31 and the largest seed. */
const FINGERPRINT_SEEDS = [...Array.from({ length: 32 }, (_, i) => i), 2 ** 31, 4_294_967_295];

export interface LockEntry {
  readonly source: string;
  readonly sourceSha256: string;
  readonly outputSha256: string;
}

export interface Lock {
  readonly templates: Readonly<Record<string, LockEntry>>;
}

const sha256 = (text: string) => createHash("sha256").update(text).digest("hex");

export function readLock(): Lock {
  return JSON.parse(readFileSync(LOCK_FILE, "utf8")) as Lock;
}

export function lockEntry(source: string, template: Template): LockEntry {
  const code = readFileSync(path.join(REPO_ROOT, source), "utf8").replace(/\r\n/g, "\n");
  const output = JSON.stringify(FINGERPRINT_SEEDS.map((seed) => template.generate(seed)));
  return { source, sourceSha256: sha256(code), outputSha256: sha256(output) };
}

const isTemplate = (value: unknown): value is Template =>
  typeof value === "object" && value !== null && "code" in value && "version" in value && "generate" in value;

/** Every template exported by a file in src/templates, with the file that defines it. */
export async function discoverTemplates(): Promise<{ key: string; source: string; template: Template }[]> {
  const files = readdirSync(path.join(REPO_ROOT, TEMPLATES_DIR)).filter((file) => file.endsWith(".ts") && !file.endsWith(".test.ts"));
  const found = [];
  for (const file of files.sort()) {
    const source = `${TEMPLATES_DIR}/${file}`;
    const module = (await import(pathToFileURL(path.join(REPO_ROOT, source)).href)) as Record<string, unknown>;
    for (const template of Object.values(module).filter(isTemplate)) {
      found.push({ key: `${template.code}@${template.version}`, source, template });
    }
  }
  return found;
}
