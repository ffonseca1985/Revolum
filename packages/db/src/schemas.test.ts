import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { DOMAIN_SCHEMAS, SCHEMA_FILES } from "./schemas.ts";

describe("schema aggregation", () => {
  it("lists one existing schema file per domain package", () => {
    expect(DOMAIN_SCHEMAS).toEqual(["identity", "content", "learning", "economy", "insights"]);
    for (const file of SCHEMA_FILES) {
      expect(existsSync(fileURLToPath(new URL(`../${file}`, import.meta.url))), file).toBe(true);
    }
  });
});
