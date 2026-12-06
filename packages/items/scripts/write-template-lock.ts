/**
 * Pins new template versions in content/templates/lock.json. Append only: it adds missing entries and never rewrites
 * an existing one. If a pinned version changed, it stops with an error: publish the change as a new version instead.
 * Usage: pnpm --filter @evolum/items lock:templates
 */
import { existsSync, writeFileSync } from "node:fs";
import process from "node:process";
import { LOCK_FILE, discoverTemplates, lockEntry, readLock, type LockEntry } from "./template-lock.ts";

const current = existsSync(LOCK_FILE) ? readLock().templates : {};
const next: Record<string, LockEntry> = { ...current };
const changed: string[] = [];

for (const { key, source, template } of await discoverTemplates()) {
  const entry = lockEntry(source, template);
  const pinned = current[key];
  if (!pinned) next[key] = entry;
  else if (pinned.sourceSha256 !== entry.sourceSha256 || pinned.outputSha256 !== entry.outputSha256) changed.push(key);
}

if (changed.length > 0) {
  console.error(`Published templates changed: ${changed.join(", ")}. Restore them and publish the change as a new version (RN-34a).`);
  process.exit(1);
}

const sorted = Object.fromEntries(Object.entries(next).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(LOCK_FILE, `${JSON.stringify({ templates: sorted }, null, 2)}\n`);
console.log(`lock.json: ${Object.keys(sorted).length} template versions pinned.`);
