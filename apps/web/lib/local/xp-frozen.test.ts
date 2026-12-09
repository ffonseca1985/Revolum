import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const source = (file: string) => readFileSync(path.join(import.meta.dirname, file), "utf8");

/** I48 and RN-135 items 1 and 6: the device neither computes nor writes XP; the legacy field stays, untyped. */
describe("XP frozen on the device", () => {
  it.each(["attempts.ts", "profile-db.ts"])("%s calls nothing of @evolum/economy", (file) => {
    expect(source(file)).not.toMatch(/@evolum\/economy/);
    expect(source(file)).not.toMatch(/applyReward|REWARD_RULES|DAILY_XP_CAP|EMPTY_LEDGER|XpLedger/);
  });

  it("attempts.ts never writes an xp field", () => {
    expect(source("attempts.ts")).not.toMatch(/\bxp\s*[:,}]/);
  });

  it("the progress_cache keeps the legacy xp field (RN-135 item 6); the database moves to v2 only for the keys of J3 (RN-112) and to v3 only for the kept_sayings store (RF-68)", () => {
    expect(source("profile-db.ts")).toMatch(/readonly xp\?: unknown;/);
    expect(source("profile-db.ts")).toMatch(/PROFILE_DB_VERSION = 3;/);
    // The v1 → v2 migration rewrites keys only; it never reads nor rewrites xp (profile-migration.test.ts).
    // The v2 → v3 step only creates kept_sayings; it touches no existing store.
    expect(source("profile-migration.ts")).not.toMatch(/\bxp\b/);
  });
});
