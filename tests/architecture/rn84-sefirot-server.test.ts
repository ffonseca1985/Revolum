import path from "node:path";
import { describe, expect, it } from "vitest";
import { findRn84Violation } from "./naming.ts";
import { identifiersAndStrings, listDirs, listFiles, read, routeSegmentName } from "./scan.ts";

/**
 * RN-84 (I6, level 0): no server table, column, route, app_event type or payload field contains `sefir`,
 * `sefirot` or a Sefirot node name. Server code: the non-content domain packages, content's infra,
 * packages/db and apps/web/app/api. The rest of @evolum/content is out: its Zod pack schemas must name
 * `sefirot_link` (RN-80), and content:import never brings those blocks to the server (RN-84).
 * Tests and fixtures are out too: they have to name the rule.
 */
const SERVER_CODE = [
  "packages/learning",
  "packages/economy",
  "packages/identity",
  "packages/insights",
  "packages/content/src/infra",
  "packages/db",
  "apps/web/app/api",
];
const CODE_FILES = /\.(ts|tsx|js|mjs|cjs|sql|json)$/;

describe("RN-84: no Sefirot on the server", () => {
  it("no identifier or string in server code names a Sefirah or node", () => {
    const files = SERVER_CODE.flatMap((dir) => listFiles(dir, CODE_FILES));
    expect(files.length).toBeGreaterThan(10);
    const violations = files.flatMap((file) =>
      identifiersAndStrings(read(file)).flatMap((token) => {
        const term = findRn84Violation(token);
        return term ? [`${file}: ${token} -> ${term}`] : [];
      }),
    );
    expect(violations).toEqual([]);
  });

  it("no API route segment names a Sefirah or node", () => {
    const violations = listDirs("apps/web/app/api").flatMap((dir) => {
      const segment = routeSegmentName(path.basename(dir));
      const term = segment ? findRn84Violation(segment) : null;
      return term ? [`${dir} -> ${term}`] : [];
    });
    expect(violations).toEqual([]);
  });

  it("the scan flags a sample payload and ignores comments", () => {
    const source = 'export const e = { type: "sefirot_link", node: "chesed_gevurah" }; // a sefirot comment does not count';
    expect(identifiersAndStrings(source).map(findRn84Violation).filter(Boolean)).toEqual(["sefirot", "chesed_gevurah"]);
  });
});
