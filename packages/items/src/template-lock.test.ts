import { describe, expect, it } from "vitest";
import { discoverTemplates, lockEntry, readLock } from "../scripts/template-lock.ts";
import { listTemplates, templateKey } from "./registry.ts";

/**
 * RN-34a: a published template version is never edited nor removed. content/templates/lock.json pins the hash of each
 * one. If this test fails, restore the template and publish the change as a new version (new file, version + 1),
 * then run `pnpm --filter @evolum/items lock:templates` to pin it.
 */
describe("content/templates/lock.json (RN-34a)", () => {
  const lock = readLock();

  it("pins exactly the registered versions: none unpinned, none removed", () => {
    const registered = listTemplates().map((t) => templateKey(t.code, t.version));
    expect(Object.keys(lock.templates).sort()).toEqual([...registered].sort());
  });

  it("every template file defines registered templates only", async () => {
    const discovered = await discoverTemplates();
    expect(discovered.map((d) => d.key).sort()).toEqual(Object.keys(lock.templates).sort());
    for (const { key, template } of discovered) {
      expect(listTemplates().includes(template), `${key} is not in the registry`).toBe(true);
    }
  });

  it("no published version changed its code or its output", async () => {
    for (const { key, source, template } of await discoverTemplates()) {
      const pinned = lock.templates[key];
      expect(pinned?.source, key).toBe(source);
      const now = lockEntry(source, template);
      expect(now.sourceSha256, `${key}: template code changed; publish a new version instead`).toBe(pinned?.sourceSha256);
      expect(now.outputSha256, `${key}: generated instances changed; publish a new version instead`).toBe(pinned?.outputSha256);
    }
  });
});
