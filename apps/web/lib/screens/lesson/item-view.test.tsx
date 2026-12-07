import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ChoiceOption, choiceMark } from "./item-view";

describe("answer option marks (RF-11, no punishing red)", () => {
  it("a chosen option is marked only while the answer is not wrong", () => {
    expect(choiceMark(true, false)).toBe("chosen");
    expect(choiceMark(true, true)).toBe("missed");
    expect(choiceMark(false, true)).toBe("none");
    expect(choiceMark(false, false)).toBe("none");
  });

  it("a wrong choice shows no check mark and is not pressed, but still says it was your choice", () => {
    const html = renderToStaticMarkup(<ChoiceOption mark="missed">R$ 1.060,00</ChoiceOption>);
    expect(html).not.toContain("✓");
    expect(html).toContain('aria-pressed="false"');
    expect(html).toContain('data-choice="missed"');
    expect(html).toContain("Sua escolha: ");
    expect(html).toContain("R$ 1.060,00");
  });

  it("a right choice keeps the check mark", () => {
    const html = renderToStaticMarkup(<ChoiceOption mark="chosen">R$ 1.600,00</ChoiceOption>);
    expect(html).toContain("✓");
    expect(html).toContain('aria-pressed="true"');
    expect(html).not.toContain("data-choice");
  });
});
