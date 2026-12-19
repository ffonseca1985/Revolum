import { readFileSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import { describe, expect, it } from "vitest";
import { termsSchema } from "./domain/schemas.ts";
import { runFixture, type Fixture } from "./fixture-harness.ts";

/*
 * RN-58a, terms of the new Regions of 19/12/2026 (propostas 12 a 17): one generated fixture per pattern, so a term added
 * to one of these entries is tested the moment it is added. `level: warning` terms flag the Revisor without failing.
 */

const TERMS_FILE = path.resolve(import.meta.dirname, "../../../content/lint/terms.yaml");
const terms = termsSchema.parse(parse(readFileSync(TERMS_FILE, "utf8")));
const IDS = [
  "curso-de-rico",
  "rede-de-piramide",
  "rotular-pessoas",
  "empreender-sem-promessa",
  "lei-como-ameaca-ou-barganha",
  "antijudaismo",
  "sinal-de-revisao-lei",
];
const DAY = "content/days/renovar-a-mente/03.yaml";

const withText = (text: string): Fixture => ({
  name: text,
  rule: "RN-58a",
  description: text,
  patches: [{ file: DAY, set: { purpose: text } }],
});

describe("RN-58a: one fixture per term of the Regions of 19/12/2026", () => {
  it("every entry exists in content/lint/terms.yaml", () => {
    expect(IDS.filter((id) => !terms.terms.some((entry) => entry.id === id))).toEqual([]);
  });

  for (const entry of terms.terms.filter((e) => IDS.includes(e.id))) {
    const level = entry.level ?? "error";
    for (const pattern of entry.patterns ?? []) {
      it(`${entry.id}: "${pattern}" is an ${level}`, () => {
        const issues = runFixture(withText(`Leia com atenção: ${pattern.toUpperCase()}, dito numa conversa.`)).issues;
        const hits = issues.filter((i) => i.rule === "RN-58a" && i.message.includes(`"${pattern}"`));
        expect(hits.map((i) => i.level)).toEqual([level]);
        expect(hits[0]?.field).toBe("purpose");
      });
    }
  }

  it("a warning term never fails the check", () => {
    const issues = runFixture(withText("Paulo discutiu com os judaizantes da Galácia.")).issues;
    expect(issues.filter((i) => i.level === "error")).toEqual([]);
    expect(issues.filter((i) => i.level === "warning" && i.rule === "RN-58a")).toHaveLength(1);
  });
});
