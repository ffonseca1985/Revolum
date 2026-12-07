import { readFileSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import { describe, expect, it } from "vitest";
import { formatIssue } from "./domain/issues.ts";
import { buildPacks } from "./domain/pack.ts";
import { guideTermsSchema } from "./domain/schemas.ts";
import { fixtureTree, repoTree, runFixture, runTree, type Fixture } from "./fixture-harness.ts";

/*
 * J7: Guias and their lines (RN-120 to RN-122, RN-142, I42, I43). One invalid fixture per rule of RN-120 lives in
 * fixtures/invalid (rn120-*, rn122-*, i42-*, i43-*). Here: one generated fixture per term of guide-terms.yaml, so a
 * term added to the file is tested the moment it is added; and the packs of the Guias.
 */

const TERMS_FILE = path.resolve(import.meta.dirname, "../../../content/lint/guide-terms.yaml");
const terms = guideTermsSchema.parse(parse(readFileSync(TERMS_FILE, "utf8")));
const DAY = "content/days/raciocinio-pedrinhas/03.yaml";
const GUIDE_RULES = new Set(["RN-120", "RN-121", "RN-122", "RN-142", "I42", "I43"]);

const companion = {
  code: "companion",
  status: "draft",
  review_domains: ["plain_language"],
  reviews: [],
  review_due_at: "2027-12-01",
  sensitive_flags: [],
  topics: [],
  name: "Protagonista (teste)",
  period: "Brasil, hoje",
  existed: false,
  imagined_allowed: true,
  intro: "Ela não existe de verdade: é uma personagem do Evolum.",
  poses: [],
};

/** A fixture where `guide` says `text` as an imagined line in Day 3 of Pedrinhas. */
const saying = (guide: "pitagoras" | "companion", text: string, rule: string): Fixture => ({
  name: `${rule}: ${text}`,
  rule,
  description: text,
  ...(guide === "companion" ? { files: { "content/guides/companion.yaml": companion } } : {}),
  patches: [{ file: DAY, set: { "guide_lines.0": { guide, speech_kind: "imagined", text } } }],
});

const ruleErrors = (fixture: Fixture, rule: string) => runFixture(fixture).issues.filter((i) => i.level === "error" && i.rule === rule);

describe("RN-121 and RN-142: one failing fixture per term of content/lint/guide-terms.yaml", () => {
  for (const entry of terms.terms) {
    const guide = entry.guides?.includes("companion") ? "companion" : "pitagoras";
    for (const pattern of entry.patterns) {
      it(`${entry.rule} "${pattern}" in a line of ${guide}`, () => {
        const text = `Olha só: ${pattern.toUpperCase()} aqui.`;
        const errors = ruleErrors(saying(guide, text, entry.rule), entry.rule);
        expect(errors.map(formatIssue).join("\n")).toContain(`"${pattern}"`);
        expect(errors[0]?.field).toBe("guide_lines.0.text");
      });
    }
  }

  it("the file holds every term RN-121 names, verbatim", () => {
    const all = terms.terms.filter((e) => e.rule === "RN-121").flatMap((e) => e.patterns);
    const rn121 = [
      "segredo", "só entre nós", "não conta pra ninguém", "senti sua falta", "estava te esperando", "fiquei triste", "melhor amigo",
      "gosto mais de você", "você é um gênio", "você é um filósofo", "número da sorte", "seu número", "número sagrado", "vibração",
      "tudo é número", "harmonia das esferas", "transmigração", "tetraktys",
    ];
    expect(rn121.filter((term) => !all.includes(term))).toEqual([]);
  });

  it("RN-142 words apply only to the Protagonista: Pitágoras saying \"trevas\" is not an RN-142 error", () => {
    expect(ruleErrors(saying("pitagoras", "Antes das lâmpadas, a noite era trevas para quem lia.", "RN-142"), "RN-142")).toEqual([]);
    expect(ruleErrors(saying("companion", "Eu estava nas trevas.", "RN-142"), "RN-142")).toHaveLength(1);
  });

  it("matching ignores accents and case, and needs the whole word", () => {
    expect(ruleErrors(saying("pitagoras", "Isso é um SEGREDO.", "RN-121"), "RN-121")).toHaveLength(1);
    expect(ruleErrors(saying("pitagoras", "Vamos ver o que vibra na corda.", "RN-121"), "RN-121")).toEqual([]);
  });
});

describe("the repository's Guias and lines (J7)", () => {
  it("no guide rule fails on the repository content", () => {
    const issues = runTree(repoTree()).issues.filter((i) => GUIDE_RULES.has(i.rule));
    expect(issues.map(formatIssue)).toEqual([]);
  });

  it("the Protagonista with an imagined line passes every guide rule", () => {
    const issues = runFixture(saying("companion", "Eu também não sabia. Vamos contar juntos?", "RN-120")).issues;
    expect(issues.filter((i) => GUIDE_RULES.has(i.rule)).map(formatIssue)).toEqual([]);
  });
});

describe("Guias in packs and manifest (RF-46, §7.3)", () => {
  it("preview: every Guia has a pack listed in manifest.guides; Days carry their lines without fact_ref", () => {
    const { guides, packs, manifest } = buildPacks(runTree(repoTree()).model, { includeDraft: true, forgivenessEnabled: false });
    expect(Object.keys(manifest.guides).sort()).toEqual(["pitagoras", "socrates"]);
    for (const guide of guides) {
      expect(manifest.guides[guide.pack.code]).toBe(guide.content_hash);
      expect(guide.pack).toMatchObject({ kind: "guide", draft: true, existed: true });
    }
    const day1 = packs.find((p) => p.pack.path === "raciocinio-pedrinhas" && p.pack.day_number === 1)?.pack;
    expect(day1?.guide_lines?.map((line) => line.speech_kind)).toEqual(["imagined", "biographical"]);
    expect(JSON.stringify(day1?.guide_lines)).not.toContain("fact_ref");
    expect(day1?.guide_first).toEqual(["pitagoras"]);
    const day2 = packs.find((p) => p.pack.path === "raciocinio-pedrinhas" && p.pack.day_number === 2)?.pack;
    expect(day2?.guide_lines?.[1]).toEqual({
      guide: "pitagoras",
      speech_kind: "source",
      text: expect.stringContaining("Euclides") as string,
      reference: "Euclides, Elementos, livro VII, definição 6",
    });
    expect(day2?.guide_first).toBeUndefined();
    const renovar = packs.find((p) => p.pack.path === "renovar-a-mente")?.pack;
    expect(renovar?.guide_lines).toBeUndefined();
  });

  it("production: a draft Guia is not published, and no Day carries its lines", () => {
    const { guides, packs, manifest } = buildPacks(runTree(fixtureTree({ unsigned: ["content/guides/pitagoras.yaml"] })).model, {
      includeDraft: false,
      forgivenessEnabled: false,
    });
    expect(guides.map((g) => g.pack.code)).toEqual(["socrates"]);
    expect(Object.keys(manifest.guides)).toEqual(["socrates"]);
    expect(packs.filter((p) => p.pack.guide_lines?.some((line) => line.guide === "pitagoras"))).toEqual([]);
  });
});
