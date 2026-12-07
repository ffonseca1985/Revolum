import type { LessonPack } from "@evolum/content/domain";
import { projectTree, type TreeState } from "@evolum/economy/domain";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { treeFacts, type TreeSources } from "../../tree/facts";
import { TreeDrawing } from "./tree-drawing";
import { treeLines } from "./tree-text";

const pack = (over: Partial<LessonPack>): LessonPack =>
  ({
    kind: "lesson",
    regime: "techne",
    confessional: false,
    axes: ["M"],
    competencies: [{ code: "troco.completar", axis: "M", label: "Troco", reviewable: true }],
    ...over,
  }) as LessonPack;

const sources = (over: Partial<TreeSources> = {}): TreeSources => ({
  donePacks: [],
  missionStatus: {},
  missionHistory: [],
  mastered: [],
  faithSeen: [],
  ...over,
});

const full: TreeState = projectTree(
  treeFacts(
    sources({
      donePacks: [pack({})],
      missionStatus: { "d01.troco": "tentei", "d02.preco": "fiz" },
      mastered: [{ code: "troco.completar", reviewable: true }],
      faithSeen: ["h.rute"],
    }),
  ),
);

describe("tree facts from the device", () => {
  it("J5 ready-when: Tentei on the Day 1 mission grows a root, and a later Não deu keeps it", () => {
    const tree = projectTree(
      treeFacts(
        sources({
          missionHistory: [
            { missionCode: "d01.troco", status: "tentei" },
            { missionCode: "d01.troco", status: "nao_deu" },
          ],
          missionStatus: { "d01.troco": "nao_deu" },
        }),
      ),
    );
    expect(tree.roots).toEqual(["d01.troco"]);
  });

  it("a Day of pause grows nothing (RN-27)", () => {
    const tree = projectTree(treeFacts(sources({ donePacks: [pack({ kind: "rest", regime: null, axes: [], competencies: [] })] })));
    expect(tree.branches).toEqual([]);
  });

  it("I7: a mastered competency taught only by confessional content grows no leaf", () => {
    const tree = projectTree(treeFacts(sources({ donePacks: [pack({ confessional: true })], mastered: [{ code: "troco.completar", reviewable: true }] })));
    expect(tree.leaves).toEqual([]);
    expect(tree.branches).toEqual([]);
  });

  it("never reads XP: the sources have no XP field", () => {
    expect(Object.keys(sources())).not.toContain("xp");
  });
});

describe("accessible list (RF-16, RN-18)", () => {
  it("CA4: reads Água, Raízes, Galhos, Folhas, Jardim in this order", () => {
    expect(treeLines(full, { "troco.completar": "Troco" }).map((line) => line.title)).toEqual(["Água", "Raízes", "Galhos", "Folhas", "Jardim"]);
  });

  it("names leaves and counts missions, with no percentage", () => {
    const text = treeLines(full, { "troco.completar": "Troco" })
      .map((line) => line.text)
      .join(" ");
    expect(text).toContain("2 missões feitas ou tentadas");
    expect(text).toContain("Troco");
    expect(text).not.toMatch(/%|XP/);
  });

  it("RN-130: a minor's list has no roots and no garden, and no empty place for them", () => {
    const minor = projectTree(treeFacts(sources({ missionStatus: { "d01.troco": "fiz" }, faithSeen: ["h.rute"] })), "minor");
    expect(treeLines(minor, {}).map((line) => line.title)).toEqual(["Água", "Galhos", "Folhas"]);
  });

  it("a new tree never shows loss words", () => {
    const text = treeLines(projectTree([]), {})
      .map((line) => line.text)
      .join(" ");
    expect(text).not.toMatch(/perd|murch|seca|falt|atras/i);
  });
});

describe("drawing (RF-16 CA7, I5)", () => {
  it("has no digit and no text inside the SVG, and is hidden from assistive technology", () => {
    const markup = renderToStaticMarkup(<TreeDrawing tree={full} />);
    const visible = markup.replace(/<[^>]+>/g, "");
    expect(visible).toBe("");
    expect(markup).toContain('aria-hidden="true"');
    expect(markup).not.toMatch(/<text/);
  });

  it("draws one root per root and one leaf per leaf", () => {
    const markup = renderToStaticMarkup(<TreeDrawing tree={full} />);
    expect(markup.match(/data-part="root"/g)).toHaveLength(2);
    expect(markup.match(/data-part="leaf"/g)).toHaveLength(1);
    expect(markup).toContain('data-part="water"');
    expect(markup).toContain('data-part="garden"');
  });

  it("RN-130: draws no root and no garden for a minor", () => {
    const minor = projectTree(treeFacts(sources({ missionStatus: { "d01.troco": "fiz" }, faithSeen: ["h.rute"] })), "minor");
    const markup = renderToStaticMarkup(<TreeDrawing tree={minor} />);
    expect(markup).not.toContain('data-part="root"');
    expect(markup).not.toContain('data-part="garden"');
    expect(markup).toContain('data-part="water"');
  });

  it("has no animation (RNF-18)", () => {
    expect(renderToStaticMarkup(<TreeDrawing tree={full} />)).not.toMatch(/animate|transition/);
  });
});
