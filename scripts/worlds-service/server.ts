import { randomBytes } from "node:crypto";
import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import { COMMON_LAW_VERSION, PHRASE_IDS } from "@evolum/worlds/domain";
import { Simulation, type WorldsAction } from "./simulation.ts";

const MAX_BODY = 4096;
const LOCAL_HOST = /^(127\.0\.0\.1|localhost)(:\d+)?$/;
const LOCAL_ORIGIN = /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/;

async function readJson(req: IncomingMessage): Promise<unknown> {
  let body = "";
  for await (const chunk of req) {
    body += String(chunk);
    if (body.length > MAX_BODY) throw new Error("body too large");
  }
  return JSON.parse(body);
}

function send(res: ServerResponse, status: number, body: unknown) {
  res.writeHead(status, { "content-type": "application/json", "cache-control": "no-store" });
  res.end(JSON.stringify(body));
}

/** Each browser tab holds its own token, so two tabs can be two people. The token goes in a header, never in the URL. */
export function createWorldsServer(): Server {
  const simulation = new Simulation();
  const sessions = new Map<string, string>();
  const streams = new Map<ServerResponse, string>();

  const broadcast = () => {
    const connected = new Set(streams.values());
    for (const [res, personId] of streams) res.write(`${JSON.stringify(simulation.viewFor(personId, connected))}\n`);
  };

  const handle = async (req: IncomingMessage, res: ServerResponse) => {
    // Local only: a page of another site reaches it neither through a renamed host nor from its own origin.
    const { origin } = req.headers;
    if (!LOCAL_HOST.test(req.headers.host ?? "") || (origin !== undefined && !LOCAL_ORIGIN.test(origin))) {
      return send(res, 403, { ok: false, reason: "not_local" });
    }
    if (origin !== undefined) {
      res.setHeader("access-control-allow-origin", origin);
      res.setHeader("access-control-allow-headers", "authorization, content-type");
      res.setHeader("vary", "origin");
    }
    if (req.method === "OPTIONS") return res.writeHead(204).end();
    const route = `${req.method} ${req.url}`;
    if (route === "GET /people") {
      return send(res, 200, { people: simulation.people(), phrases: PHRASE_IDS, lawVersion: COMMON_LAW_VERSION });
    }
    if (route === "POST /login") {
      const { personId } = (await readJson(req)) as { personId?: string };
      if (!simulation.people().some((p) => p.id === personId) || personId === undefined) return send(res, 400, { ok: false });
      const token = randomBytes(16).toString("hex");
      sessions.set(token, personId);
      return send(res, 200, { token });
    }
    const actorId = sessions.get(req.headers.authorization ?? "");
    if (actorId === undefined) return send(res, 401, { ok: false, reason: "no_session" });
    if (route === "GET /events") {
      res.writeHead(200, { "content-type": "application/x-ndjson", "cache-control": "no-store" });
      streams.set(res, actorId);
      res.on("close", () => {
        streams.delete(res);
        broadcast();
      });
      return broadcast();
    }
    if (route === "POST /act") {
      const reply = simulation.act(actorId, (await readJson(req)) as WorldsAction);
      send(res, 200, reply);
      return broadcast();
    }
    return send(res, 404, { ok: false });
  };

  return createServer((req, res) => {
    handle(req, res).catch(() => {
      if (res.headersSent) res.end();
      else send(res, 400, { ok: false, reason: "bad_request" });
    });
  });
}
