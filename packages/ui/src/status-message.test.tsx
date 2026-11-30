import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { StatusMessage } from "./status-message.tsx";

describe("StatusMessage", () => {
  it("renders a single h1 with the title", () => {
    const html = renderToStaticMarkup(<StatusMessage title="Evolum em construção">Volte em breve.</StatusMessage>);
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(html).toContain("Evolum em construção");
  });
});
