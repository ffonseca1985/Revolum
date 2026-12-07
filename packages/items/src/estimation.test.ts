import { describe, expect, it } from "vitest";
import { getTemplate, gradeResponse } from "./registry.ts";

/** Parecer p adendo §3: estimation codes share one core; these properties hold for each of them. */
const ESTIMATION = [
  ["estimativa_inteiros", 1],
  ["estimativa_decimais", 1],
] as const;

describe.each(ESTIMATION)("%s@%i (p adendo §3)", (code, version) => {
  const template = getTemplate(code, version)!;
  const items = Array.from({ length: 10_000 }, (_, seed) => template.generate(seed));

  it("tells the exact result in about half of the seeds, so the answer is not always \"não\"", () => {
    const right = items.filter((item) => item.answer === "sim").length;
    expect(right / items.length).toBeGreaterThan(0.45);
    expect(right / items.length).toBeLessThan(0.55);
    expect(items.every((item) => item.answer === "sim" || item.answer === "nao")).toBe(true);
  });

  it("makes a wrong result wrong by an order of magnitude, never by a little", () => {
    for (const { params } of items) {
      const ratio = Number(params.claim) / Number(params.exact);
      if (params.claimIsRight) expect(ratio).toBe(1);
      else expect(ratio >= 5 || ratio <= 0.2, `${params.claim} against ${params.exact}`).toBe(true);
    }
  });

  it("offers the same three options in every seed: Sim and Não with the right rounding, Não with the wrong one", () => {
    for (const item of items.slice(0, 500)) {
      expect(item.options.map((o) => o.value).sort()).toEqual(["nao", "nao_outra_estimativa", "sim"]);
      const label = (value: string) => item.options.find((o) => o.value === value)?.label ?? "";
      expect(label("sim").replace(/^Sim: /, "")).toBe(label("nao").replace(/^Não: /, ""));
    }
  });

  it("diagnoses each wrong choice by its named error", () => {
    for (const item of items.slice(0, 500)) {
      const ref = { templateCode: code, templateVersion: version, seed: item.seed };
      expect(gradeResponse(ref, "nao_outra_estimativa").errorCode).toBe("razao_errada");
      if (item.answer === "sim") {
        expect(gradeResponse(ref, "sim").correct).toBe(true);
        expect(gradeResponse(ref, "nao").errorCode).toBe("recusou_conta_certa");
      } else {
        expect(gradeResponse(ref, "nao").correct).toBe(true);
        expect(gradeResponse(ref, "sim").errorCode).toBe("aceitou_sem_conferir");
      }
    }
  });

  it("puts the right answer in every position", () => {
    const positions = new Set(items.slice(0, 500).map((item) => item.options.findIndex((o) => o.value === item.answer)));
    expect([...positions].sort()).toEqual([0, 1, 2]);
  });
});
