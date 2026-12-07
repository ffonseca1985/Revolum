import type { GuidePack, PackGuideLine } from "@evolum/content/domain";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CareProvider } from "../../care/care-provider";
import { CheckIn } from "../check-in/check-in";
import { StoryView } from "../day/story-view";
import { HelpScreen } from "../help/help-screen";
import { Practice } from "../practice/practice";
import { GuideBalloon, GuideIntro } from "./guide-balloon";

/* J7: the Guia balloon and "Quem é este guia?" (RF-46, I42), and no Guia on the I43 screens (RF-46 CA2, RN-122). */

const line = (speech_kind: PackGuideLine["speech_kind"], reference: string | null = null): PackGuideLine => ({
  guide: "pitagoras",
  speech_kind,
  text: "Monte as pedrinhas e veja se o quadrado fecha.",
  reference,
});

const pitagoras: GuidePack = {
  format: 2,
  kind: "guide",
  draft: true,
  code: "pitagoras",
  name: "Pitágoras",
  period: "Grécia antiga, século VI a.C.",
  existed: true,
  intro: "Pitágoras viveu de verdade. Este desenho é nosso.",
  poses: [],
  reviews: [],
};

describe("Guia balloon (RF-46, I42)", () => {
  it("an imagined line shows the Guia's name and the label \"fala imaginada\"", () => {
    const html = renderToStaticMarkup(<GuideBalloon name="Pitágoras" line={line("imagined")} />);
    expect(html).toContain("Pitágoras");
    expect(html).toContain("fala imaginada");
    expect(html).toContain('data-guide="pitagoras"');
  });

  it("a source line shows the text in quotation marks and the reference under it, without the label", () => {
    const html = renderToStaticMarkup(<GuideBalloon name="Pitágoras" line={line("source", "Aristóteles, Física III.4")} />);
    expect(html).toContain("“Monte as pedrinhas e veja se o quadrado fecha.”");
    expect(html).toContain("Aristóteles, Física III.4");
    expect(html).not.toContain("fala imaginada");
  });

  it("a biographical line is plain text: no quotation marks, no label", () => {
    const html = renderToStaticMarkup(<GuideBalloon name="Pitágoras" line={line("biographical")} />);
    expect(html).not.toContain("“");
    expect(html).not.toContain("fala imaginada");
  });

  it("\"Ouvir\" is named \"leitura do celular\" (RF-46 CA3)", () => {
    expect(renderToStaticMarkup(<GuideBalloon name="Pitágoras" line={line("imagined")} />)).toContain("leitura do celular");
  });
});

describe("the Guia's portrait (J7b)", () => {
  const portrait = { src: "blob:evolum/pitagoras-neutral", alt: "Desenho de Pitágoras feito pelo Evolum." };

  it("the balloon shows the drawing next to the name, decorative (the name is the text beside it)", () => {
    const html = renderToStaticMarkup(<GuideBalloon name="Pitágoras" portrait={portrait} line={line("biographical")} />);
    expect(html).toContain('src="blob:evolum/pitagoras-neutral"');
    expect(html).toContain('alt=""');
    expect(html).toContain("guide-mark--art");
  });

  it("without the drawing on the device the balloon keeps the initial", () => {
    const html = renderToStaticMarkup(<GuideBalloon name="Pitágoras" line={line("biographical")} />);
    expect(html).not.toContain("<img");
    expect(html).toContain(">P</span>");
  });

  it("\"Quem é este guia?\" open shows the whole drawing with the pose's alt text", () => {
    const html = renderToStaticMarkup(<GuideIntro guide={pitagoras} portrait={portrait} open />);
    expect(html).toContain('alt="Desenho de Pitágoras feito pelo Evolum."');
    expect(html).toContain("guide-mark--large");
  });
});

describe("\"Quem é este guia?\" (RF-46)", () => {
  it("open on the first appearance: existed, when, and that the drawing is Evolum's", () => {
    const html = renderToStaticMarkup(<GuideIntro guide={pitagoras} open />);
    expect(html).toContain("Quem é este guia?");
    expect(html).toContain("Existiu de verdade · Grécia antiga, século VI a.C.");
    expect(html).toContain("Este desenho é nosso.");
    expect(html).toContain('aria-expanded="true"');
  });

  it("closed on the other Days: one tap away, the text not in the page", () => {
    const html = renderToStaticMarkup(<GuideIntro guide={{ ...pitagoras, existed: false }} open={false} />);
    expect(html).toContain('aria-expanded="false"');
    expect(html).not.toContain("Este desenho é nosso.");
  });
});

describe("I43: no Guia on the screens of help, check-in, practice and the Story (render test)", () => {
  const story = {
    kind: "story",
    title: "Uma História",
    context: "Contexto.",
    retold_text: "Texto recontado.",
    key_verse: { text: "Versículo (adaptado).", adapted: true, reference: { book: "GEN", chapter: 12, verse_start: 1, display: "Gênesis 12:1" } },
    turn: "A virada.",
    comprehension: [],
    promise_disclaimer: false,
    references: [],
  } as unknown as Parameters<typeof StoryView>[0]["story"];

  const screens = {
    help: <HelpScreen section={undefined} onShowViolence={() => undefined} />,
    violence: <HelpScreen section="violencia" onShowViolence={() => undefined} />,
    "check-in": (
      <CareProvider>
        <CheckIn />
      </CareProvider>
    ),
    // Without a profile on the device Practice renders nothing here; the import rule (§8.5 rule 12) covers the rest.
    practice: <Practice />,
    story: <StoryView story={story} onDone={() => undefined} />,
  };

  for (const [name, screen] of Object.entries(screens)) {
    it(`${name}: no data-guide, no "fala imaginada", no "Quem é este guia?"`, () => {
      const html = renderToStaticMarkup(screen);
      if (name !== "practice") expect(html.length).toBeGreaterThan(0);
      expect(html).not.toContain("data-guide");
      expect(html).not.toContain("fala imaginada");
      expect(html).not.toContain("Quem é este guia?");
    });
  }
});
