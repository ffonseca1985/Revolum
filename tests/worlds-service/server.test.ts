import type { AddressInfo } from "node:net";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createWorldsServer } from "../../scripts/worlds-service/server.ts";

const server = createWorldsServer();
let base = "";

interface View {
  characters: { id: string; at: number[]; phrase: string | null }[];
}

/** One browser: its own token and its own stream. */
async function connect(personId: string) {
  const login = await fetch(`${base}/login`, { method: "POST", body: JSON.stringify({ personId }) });
  const { token } = (await login.json()) as { token: string };
  const headers = { authorization: token };
  const events = await fetch(`${base}/events`, { headers });
  if (!events.body) throw new Error("no stream");
  const reader = events.body.pipeThrough(new TextDecoderStream()).getReader();
  let rest = "";
  return {
    act: async (action: unknown) =>
      (await fetch(`${base}/act`, { method: "POST", headers, body: JSON.stringify(action) })).json() as Promise<{
        ok: boolean;
        code?: string;
      }>,
    async until(test: (view: View) => boolean): Promise<View> {
      for (;;) {
        const { value, done } = await reader.read();
        if (done) throw new Error("stream ended");
        const lines = (rest + value).split("\n");
        rest = lines.pop() ?? "";
        const found = lines.map((line) => JSON.parse(line) as View).find(test);
        if (found) return found;
      }
    },
    close: () => reader.cancel(),
  };
}

beforeAll(async () => {
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
afterAll(() => {
  server.closeAllConnections();
  server.close();
});

describe("worlds service", () => {
  it("one connection sees the other arrive, walk and talk", async () => {
    const ana = await connect("ana");
    const beto = await connect("beto");
    const { code } = await ana.act({ type: "invite" });
    expect((await beto.act({ type: "enter_with_code", code, lawVersion: 1 })).ok).toBe(true);
    const beside = (view: View) => view.characters.find((c) => c.id === "beto");
    await ana.until((view) => beside(view) !== undefined);
    await beto.act({ type: "move", at: [0, 2, 0] });
    await ana.until((view) => beside(view)?.at.join() === "0,1,0");
    await beto.act({ type: "say", phrase: "hello" });
    await ana.until((view) => beside(view)?.phrase === "hello");
    expect((await beto.act({ type: "move", at: ["a", null] })).ok).toBe(false);
    await beto.close();
    await ana.until((view) => beside(view) === undefined);
    await ana.close();
  });

  it("answers the local app, and refuses other sites and unknown sessions", async () => {
    const local = await fetch(`${base}/people`, { headers: { origin: "http://localhost:3010" } });
    expect(local.headers.get("access-control-allow-origin")).toBe("http://localhost:3010");
    expect((await fetch(`${base}/people`, { headers: { origin: "https://example.com" } })).status).toBe(403);
    expect((await fetch(`${base}/events`)).status).toBe(401);
  });
});
