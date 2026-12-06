import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { BottomNav } from "./bottom-nav.tsx";
import { Button } from "./button.tsx";
import { Card } from "./card.tsx";
import { Dialog } from "./dialog.tsx";
import { Feedback } from "./feedback.tsx";
import { HistorylessOverlay } from "./historyless-overlay.tsx";
import { ListenButton } from "./listen-button.tsx";
import { Option } from "./option.tsx";
import { StepBar } from "./step-bar.tsx";

const noop = () => {};

describe("Button", () => {
  it("is a non-submitting button with a 48 px minimum target", () => {
    const html = renderToStaticMarkup(<Button>Começar agora</Button>);
    expect(html).toContain('type="button"');
    expect(html).toContain("min-h-touch");
    expect(html).toContain("min-w-touch");
  });
});

describe("Option", () => {
  it("announces the selected state with aria-pressed and a check mark", () => {
    expect(renderToStaticMarkup(<Option selected>Bem</Option>)).toContain('aria-pressed="true"');
    expect(renderToStaticMarkup(<Option selected>Bem</Option>)).toContain("✓");
    expect(renderToStaticMarkup(<Option>Bem</Option>)).toContain('aria-pressed="false"');
  });
});

describe("StepBar", () => {
  it("says the step in words and clamps out-of-range values", () => {
    expect(renderToStaticMarkup(<StepBar current={2} total={5} />)).toContain("Passo 2 de 5");
    expect(renderToStaticMarkup(<StepBar current={9} total={3} />)).toContain("Passo 3 de 3");
  });

  it("has no timer (I27)", () => {
    expect(renderToStaticMarkup(<StepBar current={1} total={4} />)).not.toMatch(/segundo|minuto|tempo/i);
  });
});

describe("Feedback", () => {
  it("is a polite status with the result in words", () => {
    const html = renderToStaticMarkup(<Feedback kind="incorrect" title="Ainda não">Veja a explicação.</Feedback>);
    expect(html).toContain('role="status"');
    expect(html).toContain("Ainda não");
  });
});

describe("Card", () => {
  it("uses h2 by default and h3 on request", () => {
    expect(renderToStaticMarkup(<Card title="Missão" />)).toContain("<h2");
    expect(renderToStaticMarkup(<Card title="Missão" headingLevel={3} />)).toContain("<h3");
  });
});

describe("ListenButton", () => {
  it("shows Ouvir, Parar, or the unavailable text", () => {
    expect(renderToStaticMarkup(<ListenButton state="idle" onListen={noop} />)).toContain("Ouvir");
    expect(renderToStaticMarkup(<ListenButton state="playing" onStop={noop} />)).toContain("Parar");
    const unavailable = renderToStaticMarkup(<ListenButton state="unavailable" unavailableText="Sem voz." />);
    expect(unavailable).toContain("Sem voz.");
    expect(unavailable).not.toContain("<button");
  });
});

describe("BottomNav", () => {
  const TestLink = ({ href, className, children, ...rest }: { href: string; className: string; children: ReactNode; "aria-current"?: "page" | undefined }) => (
    <a href={href} className={className} aria-current={rest["aria-current"]}>
      {children}
    </a>
  );

  it("renders every label and marks the current tab", () => {
    const html = renderToStaticMarkup(
      <BottomNav
        linkComponent={TestLink}
        items={[
          { href: "/today", label: "Hoje", icon: null, current: true },
          { href: "/learn", label: "Aprender", icon: null, current: false },
        ]}
      />,
    );
    expect(html).toContain('aria-label="Principal"');
    expect(html).toContain("Hoje");
    expect(html).toContain("Aprender");
    expect(html.match(/aria-current="page"/g)).toHaveLength(1);
  });
});

describe("Dialog and HistorylessOverlay", () => {
  it("render nothing inside the dialog while closed", () => {
    const dialog = renderToStaticMarkup(
      <Dialog open={false} onClose={noop} title="Título">
        conteúdo
      </Dialog>,
    );
    expect(dialog).toContain("<dialog");
    expect(dialog).not.toContain("conteúdo");
    const overlay = renderToStaticMarkup(
      <HistorylessOverlay open={false} onClose={noop} title="Ajuda">
        conteúdo
      </HistorylessOverlay>,
    );
    expect(overlay).not.toContain("conteúdo");
  });
});
