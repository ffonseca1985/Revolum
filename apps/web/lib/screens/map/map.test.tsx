import { contrastRatio, PATH_SYMBOLS } from "@evolum/content/domain";
import { projectMap, projectTree, type MapCatalog, type MapFact, type TreeState } from "@evolum/economy/domain";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { TreeDrawing } from "../tree/tree-drawing";
import type { MapLabels } from "./labels";
import { MapScreen } from "./map-screen";
import { Notebook } from "./notebook";
import { PathSymbolIcon } from "./path-symbols";
import { glowOf } from "./region-look";

const catalog: MapCatalog = {
  paths: [
    {
      code: "renovar-a-mente",
      audience: ["adult"],
      dayCount: 10,
      segments: [
        { id: "t1", days: [1, 8], bossDay: 8, treasure: "lupa" },
        { id: "t2", days: [9, 10], bossDay: null, treasure: null },
      ],
      discoveries: { 1: "d1" },
    },
    { code: "outra", audience: ["adult"], dayCount: 2, segments: [], discoveries: {} },
  ],
};

const labels: MapLabels = {
  paths: {
    "renovar-a-mente": {
      title: "Renovar a Mente",
      symbol: "sprout",
      color: "#1f5f3f",
      segments: { t1: "Primeiro trecho", t2: "Segundo trecho" },
      days: { 1: { title: "Troco sem medo", warning: false }, 2: { title: "Preço por quilo", warning: false } },
    },
    outra: { title: "Outra", symbol: "", color: "#334455", segments: {}, days: {} },
  },
  treasures: { lupa: "Lupa de bolso" },
  discoveries: { d1: "O troco se conta para cima." },
};

const viewer = { band: "adult", garden: true } as const;
const tree: TreeState = projectTree([{ type: "faith_seen", blockId: "h.rute" }, { type: "faith_seen", blockId: "h.davi" }]);
const noop = () => undefined;

const render = (facts: MapFact[], treeState: TreeState = tree, calm = false, mapLabels = labels) =>
  renderToStaticMarkup(
    <MapScreen map={projectMap(catalog, facts, viewer, { path: "renovar-a-mente", day: 2 })} tree={treeState} labels={mapLabels} calm={calm} onOpenStop={noop} />,
  );

const drawings = (markup: string) => markup.match(/<svg[^>]*data-testid="map-drawing"[\s\S]*?<\/svg>/g) ?? [];
const gardenOf = (markup: string) => /<g data-part="garden">[\s\S]*?<\/g>/.exec(markup)?.[0];

describe("Mapa drawing (RF-42)", () => {
  it("RN-138: every catalog symbol has a drawing and its Trilha name remains readable", () => {
    for (const symbol of PATH_SYMBOLS) {
      const icon = renderToStaticMarkup(<PathSymbolIcon symbol={symbol} color="#1f5f3f" glow="#86d1a8" />);
      expect(icon).toContain(`data-symbol="${symbol}"`);
      expect(icon).toContain('aria-hidden="true"');
    }
    const markup = render([]);
    expect(markup).toMatch(/<h2[^>]*>Renovar a Mente<\/h2>/);
    expect(markup).toMatch(/<svg[^>]*data-part="island"[^>]*data-symbol="sprout"/);
  });

  it("keeps Trilha glows visible against the night sky", () => {
    for (const color of ["#1f5f3f", "#2f45a3", "#6b3e91", "#0b5f6b", "#1d6a72", "#5a4a3f"]) {
      expect(contrastRatio(glowOf(color), "#101a33")).toBeGreaterThanOrEqual(3);
    }
  });

  it("CA3: no digit, percentage or 'X de Y' in the drawing", () => {
    const trail = labels.paths["renovar-a-mente"]!;
    const mapLabels = {
      ...labels,
      paths: { ...labels.paths, "renovar-a-mente": { ...trail, days: { ...trail.days, 9: { title: "Contas com 10", warning: false } } } },
    };
    const markup = render([{ type: "day_done", path: "renovar-a-mente", day: 1 }, { type: "day_started", path: "renovar-a-mente", day: 3 }], tree, false, mapLabels);
    const svgs = drawings(markup);
    // One drawing per Trecho.
    expect(svgs).toHaveLength(3);
    expect(svgs[0]).toContain("Troco sem medo");
    expect(markup).toContain("Contas com 10");
    for (const svg of svgs) {
      const visible = svg.replace(/<[^>]+>/g, " ");
      expect(visible).not.toMatch(/\d|%/);
      expect(svg).toContain('aria-hidden="true"');
    }
  });

  it("CA1 and I38: nothing locked, no lock and no fog anywhere", () => {
    const markup = render([]);
    expect(markup).not.toMatch(/\b(locked|lock|cadeado|bloquead\w*|névoa|fog)\b/i);
  });

  it("CA2: states in words and shape; only one Stop is Sugerida", () => {
    const markup = render([{ type: "day_done", path: "renovar-a-mente", day: 1 }, { type: "day_started", path: "renovar-a-mente", day: 3 }]);
    const svg = drawings(markup).join("");
    expect(svg).toContain(">feita<");
    expect(svg).toContain(">em andamento<");
    expect(svg).toContain(">nova<");
    expect(svg.match(/data-suggested="true"/g)).toHaveLength(1);
    expect(svg.match(/>Sugerida</g)).toHaveLength(1);
  });

  it("shows the Guardião and the announced Treasure", () => {
    const markup = render([]);
    expect(markup).toContain('data-boss="true"');
    expect(markup).toContain("Lupa de bolso");
    expect(markup).toContain('data-kept="false"');
  });

  it("CA7: every Trecho of every Região ends with the 'Voltar ao centro' button, in the flow", () => {
    const markup = render([]);
    const trechos = catalog.paths.reduce((total, path) => total + Math.max(path.segments.length, 1), 0);
    expect(markup.match(/Voltar ao centro/g)).toHaveLength(trechos);
    expect(markup).not.toMatch(/sticky/);
  });

  it("CA8: finishing a Stop does not change the Jardim", () => {
    const before = gardenOf(render([]));
    const after = gardenOf(render([{ type: "day_done", path: "renovar-a-mente", day: 1 }]));
    expect(before).toBeDefined();
    expect(after).toBe(before);
  });

  it("CA9 (IJ-10): the same TreeState draws the same Jardim in the Árvore and in the Mapa", () => {
    const opened: TreeState = projectTree([{ type: "faith_seen", blockId: "h.rute" }, { type: "faith_seen", blockId: "h.davi" }, { type: "faith_seen", blockId: "p.salmo" }]);
    const inTree = gardenOf(renderToStaticMarkup(<TreeDrawing tree={opened} />));
    const inMap = gardenOf(render([], opened));
    expect(inMap).toBe(inTree);
    // And opening a faith block changes both the same way.
    expect(gardenOf(render([], tree))).toBe(gardenOf(renderToStaticMarkup(<TreeDrawing tree={tree} />)));
    expect(inMap).not.toBe(gardenOf(render([], tree)));
  });

  it("RNF-18: Modo calmo renders no animation class and no glow", () => {
    const calm = render([], tree, true);
    expect(calm).not.toMatch(/map-enter|map-glow/);
    expect(render([])).toMatch(/map-enter/);
  });
});

describe("accessible list (RF-42 CA6, CA3)", () => {
  it("reads Árvore, Jardim, Regiões in catalog order, Trechos, Paradas", () => {
    const markup = render([{ type: "day_done", path: "renovar-a-mente", day: 1 }]);
    const list = /<ul[^>]*data-testid="map-list"[\s\S]*<\/ul>/.exec(markup)?.[0] ?? "";
    const parts = [...list.matchAll(/data-part="(tree|garden|region|segment|stop)"/g)].map((match) => match[1]);
    expect(parts.slice(0, 4)).toEqual(["tree", "garden", "region", "segment"]);
    expect(parts[4]).toBe("stop");
    expect(parts.filter((part) => part === "region")).toHaveLength(2);
    // The second Região comes after every Trecho and Parada of the first.
    const second = parts.lastIndexOf("region");
    expect(parts.slice(3, second).every((part) => part === "segment" || part === "stop")).toBe(true);
    expect(list.indexOf("Renovar a Mente")).toBeLessThan(list.indexOf("Outra"));
  });

  it("names the Stops done, with no count and no number", () => {
    const markup = render([{ type: "day_done", path: "renovar-a-mente", day: 1 }]);
    const list = /<ul[^>]*data-testid="map-list"[\s\S]*<\/ul>/.exec(markup)?.[0] ?? "";
    const text = list.replace(/<[^>]+>/g, " ");
    expect(text).toContain("Troco sem medo: feita");
    expect(text).toContain("Descoberta: O troco se conta para cima.");
    expect(text).not.toMatch(/\d|%/);
  });

  it("without the Jardim (a minor, J8), no Jardim line and no empty place", () => {
    const minorTree: TreeState = { ...tree, garden: null };
    const markup = render([], minorTree);
    expect(markup).not.toContain('data-part="garden"');
  });
});

describe("Caderno de descobertas (RF-45, I41)", () => {
  it("shows only the pages found, in order, with no count", () => {
    const map = projectMap(
      catalog,
      [
        { type: "day_done", path: "renovar-a-mente", day: 8 },
        { type: "day_done", path: "renovar-a-mente", day: 1 },
      ],
      viewer,
    );
    const markup = renderToStaticMarkup(<Notebook pages={map.notebook} labels={labels} />);
    const text = markup.replace(/<[^>]+>/g, " ");
    expect(text.indexOf("Tesouro: Lupa de bolso")).toBeLessThan(text.indexOf("O troco se conta para cima."));
    expect(text).not.toMatch(/\d|%|\bde\s+\d/);
  });

  it("an empty Caderno has no gap and no silhouette", () => {
    const markup = renderToStaticMarkup(<Notebook pages={[]} labels={labels} />);
    expect(markup.replace(/<[^>]+>/g, " ")).not.toMatch(/\d/);
    expect(markup).not.toContain("<li");
  });
});

describe("A2 look (FJ-20)", () => {
  it("a line between two Paradas feitas is lit, and the island of a Região with a Parada feita is lit", () => {
    const markup = render([
      { type: "day_done", path: "renovar-a-mente", day: 1 },
      { type: "day_done", path: "renovar-a-mente", day: 2 },
    ]);
    expect(markup.match(/data-part="light" data-lit="true"/g)).toHaveLength(1);
    expect(markup).toMatch(/<section[^>]*data-part="region"[^>]*data-lit="true"/);
    expect(render([])).not.toMatch(/data-lit="true"/);
  });

  it("RNF-18: Modo calmo renders no floating, drifting or twinkling class", () => {
    expect(render([], tree, true)).not.toMatch(/map-(float|drift|twinkle)/);
  });
});

describe("Em breve (RF-09 CA2)", () => {
  it("a Day not published reads 'em breve', dimmer with a dotted ring, and is never a lock", () => {
    const markup = render([]);
    const svg = drawings(markup)[0] ?? "";
    // Day 3 has no pack in the labels: it is coming soon. Day 1 is published: it is nova.
    const stops = svg.split('<g data-part="stop"').slice(1);
    const soon = stops.filter((stop) => stop.includes('data-soon="true"'));
    expect(soon.length).toBeGreaterThan(0);
    for (const stop of soon) {
      expect(stop).toMatch(/>(Guardião, )?em breve</);
      expect(stop).not.toMatch(/nova</);
      expect(stop).toContain('stroke-dasharray="2 5"');
    }
    expect(stops[0]).not.toContain("data-soon");
    expect(stops[0]).toContain(">nova<");
    expect(markup).not.toMatch(/\b(locked|lock|cadeado|bloquead\w*)\b/i);
  });

  it("a Day done or started keeps its state even without its pack (I38)", () => {
    const svg = drawings(render([{ type: "day_done", path: "renovar-a-mente", day: 4 }, { type: "day_started", path: "renovar-a-mente", day: 5 }]))[0] ?? "";
    expect(svg).toMatch(/data-state="done"(?![^>]*data-soon)/);
    expect(svg).not.toMatch(/data-state="(done|in_progress)"[^>]*data-soon/);
  });

  it("the list says 'Em breve' alone, without a state", () => {
    const markup = render([]);
    const list = /<ul[^>]*data-testid="map-list"[\s\S]*<\/ul>/.exec(markup)?.[0] ?? "";
    expect(list).toContain(">Em breve<");
    expect(list).not.toContain("Em breve: nova");
    expect(list).toContain("Em breve, Guardião");
  });
});
