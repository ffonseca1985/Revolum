"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Muitos Mundos, test screen (proposta 19, docs/adr/muitos-mundos.md). Talks to the local service started by
 * `pnpm worlds:service`, with fictional people only. Development only, behind a flag that is off by default; never in a
 * production build. Every permission comes from the service: this file only carries what it says.
 *
 * The token goes in the `authorization` header, never in the URL, and lives in sessionStorage, so each tab can be a
 * different person. fetch always says `credentials: "omit"` (§8.5 rule 9).
 */
export const WORLDS_ON = process.env.NEXT_PUBLIC_WORLDS === "on" && process.env.NODE_ENV !== "production";

const SERVICE = "http://127.0.0.1:4180";
const TOKEN_KEY = "evolum.worlds.token";

export type WorldsPoint = readonly [number, number, number];

export interface WorldsPerson {
  readonly id: string;
  readonly name: string;
  readonly color: string;
}

export interface WorldsCharacter extends WorldsPerson {
  readonly at: WorldsPoint;
  readonly phrase: string | null;
  readonly phraseAt: number;
}

export interface WorldsExhibit {
  readonly id: string;
  readonly label: string;
  readonly steps: readonly string[];
  readonly exposed: boolean;
  /** It came from someone else (never says from whom: that person did not agree to be named here). */
  readonly learned: boolean;
  readonly asked: boolean;
}

export interface WorldsRules {
  readonly open: boolean;
  readonly recommendable: boolean;
  readonly acceptsGifts: boolean;
  readonly acceptsTalk: boolean;
}

export interface WorldsRecommendation {
  readonly worldId: string;
  readonly canLearn: readonly string[];
  readonly canTeach: readonly string[];
  readonly inCommon: readonly string[];
  readonly asked: boolean;
}

export interface WorldsView {
  readonly me: { readonly id: string; readonly name: string };
  readonly role: "owner" | "visitor" | "outsider";
  readonly place: { readonly worldId: string; readonly name: string; readonly hostId: string; readonly color: string };
  readonly may: { readonly talk: boolean; readonly gift: boolean };
  readonly characters: readonly WorldsCharacter[];
  readonly exhibits: readonly WorldsExhibit[];
  readonly mine: {
    readonly rules: WorldsRules;
    readonly exhibits: readonly (Omit<WorldsExhibit, "learned" | "asked"> & { readonly taughtBy: string | null })[];
    readonly blocked: readonly { readonly id: string; readonly name: string }[];
  };
  readonly wishes: readonly { readonly fromId: string; readonly name: string; readonly exhibitId: string; readonly label: string }[];
  readonly requests: readonly { readonly requesterId: string; readonly name: string }[];
  readonly approved: readonly { readonly worldId: string; readonly name: string }[];
  readonly gifts: readonly { readonly id: number; readonly from: string; readonly label: string }[];
  readonly recommendations: readonly WorldsRecommendation[];
}

export type WorldsAction =
  | { readonly type: "move"; readonly at: WorldsPoint }
  | { readonly type: "say"; readonly phrase: string }
  | { readonly type: "invite" }
  | { readonly type: "enter_with_code"; readonly code: string; readonly lawVersion: number }
  | { readonly type: "leave" }
  | { readonly type: "end_visit"; readonly visitorId: string }
  | { readonly type: "ask"; readonly worldId: string }
  | { readonly type: "enter_approved"; readonly worldId: string; readonly lawVersion: number }
  | { readonly type: "answer"; readonly requesterId: string; readonly accept: boolean }
  | { readonly type: "ask_to_learn"; readonly exhibitId: string }
  | { readonly type: "dismiss_wish"; readonly exhibitId: string; readonly fromId: string }
  | { readonly type: "offer"; readonly exhibitId: string; readonly toId: string }
  | { readonly type: "answer_gift"; readonly giftId: number; readonly accept: boolean }
  | { readonly type: "expose"; readonly exhibitId: string; readonly exposed: boolean }
  | { readonly type: "rules"; readonly rules: WorldsRules }
  | { readonly type: "block"; readonly personId: string }
  | { readonly type: "unblock"; readonly personId: string }
  | { readonly type: "report" };

export type WorldsReply = { readonly ok: true; readonly code?: string } | { readonly ok: false; readonly reason: string };

/** The ready phrases, in the person's words. The service stores only the id (no typed text, no AI). */
export const PHRASES: Record<string, string> = {
  hello: "Olá!",
  teach_me_this: "Me ensina isso?",
  may_i_show_you_something: "Posso te mostrar uma coisa?",
  i_learned_from_you: "Aprendi com você",
  thank_you: "Obrigado",
  not_now: "Agora não",
  goodbye: "Até mais",
};

/** The common law (proposta 18, section 3): the same in every world; the owner cannot turn it off. */
export const COMMON_LAW = [
  "Ninguém toma: nada sai de um mundo sem oferta do dono e aceite de quem recebe.",
  "Ninguém humilha, ameaça, engana, vende nem pede dinheiro, senha ou documento.",
  "Cada um sai quando quiser, sem explicar e sem perder nada.",
  "A fé pode ser mostrada e nunca imposta nem cobrada.",
  "\"Preciso de ajuda agora\" está sempre visível, também na visita.",
  "Denúncia vai para a equipe do Evolum, nunca para o dono do mundo.",
] as const;

/**
 * What a refusal says. Closed world and block say the same thing, and a repeated request never reveals a refusal
 * (proposta 19, "Regras que a tela não pode quebrar").
 */
export function refusalText(reason: string): string {
  if (reason === "world_closed" || reason === "not_allowed" || reason === "blocked") return "Este mundo está fechado.";
  if (reason === "already_asked" || reason === "already_answered") return "Você já fez este pedido.";
  if (reason === "entry_invalid") return "Este código não vale. Confira com quem te convidou.";
  if (reason === "ethics_not_accepted") return "Para entrar, é preciso aceitar a Lei comum.";
  if (reason === "too_many_requests") return "Este limite de pedidos do dia já foi atingido.";
  if (reason === "not_offered") return "Este presente não está mais disponível.";
  if (reason === "not_in_the_visit") return "Esta visita já terminou.";
  return "Não deu certo agora. Tente de novo.";
}

const readToken = () => {
  try {
    return sessionStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
};
const writeToken = (token: string | null) => {
  try {
    if (token) sessionStorage.setItem(TOKEN_KEY, token);
    else sessionStorage.removeItem(TOKEN_KEY);
  } catch {
    // A tab without storage still works until it is closed.
  }
};

export interface WorldsSession {
  /** null while asking; false when the service is not running (then the screen stays as it was). */
  readonly available: boolean | null;
  readonly people: readonly WorldsPerson[];
  readonly phrases: readonly string[];
  readonly lawVersion: number;
  readonly view: WorldsView | null;
  readonly signedIn: boolean;
  readonly login: (personId: string) => Promise<boolean>;
  readonly logout: () => void;
  readonly act: (action: WorldsAction) => Promise<WorldsReply>;
}

export function useWorldsSession(enabled: boolean): WorldsSession {
  const [available, setAvailable] = useState<boolean | null>(null);
  const [people, setPeople] = useState<readonly WorldsPerson[]>([]);
  const [phrases, setPhrases] = useState<readonly string[]>([]);
  const [lawVersion, setLawVersion] = useState(0);
  const [sessionKey, setSessionKey] = useState<string | null>(() => (typeof window === "undefined" ? null : readToken()));
  const [view, setView] = useState<WorldsView | null>(null);
  const tokenRef = useRef<string | null>(sessionKey);
  useEffect(() => {
    tokenRef.current = sessionKey;
  }, [sessionKey]);

  useEffect(() => {
    if (!enabled) return;
    let alive = true;
    fetch(`${SERVICE}/people`, { credentials: "omit", cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: { people: WorldsPerson[]; phrases: string[]; lawVersion: number }) => {
        if (!alive) return;
        setPeople(data.people);
        setPhrases(data.phrases);
        setLawVersion(data.lawVersion);
        setAvailable(true);
      })
      .catch(() => alive && setAvailable(false));
    return () => {
      alive = false;
    };
  }, [enabled]);

  /** The open stream: one JSON line with the whole view at every change. Reconnects after a drop. */
  useEffect(() => {
    if (!enabled || !available || !sessionKey) return;
    const abort = new AbortController();
    let retry: ReturnType<typeof setTimeout> | null = null;
    const listen = async () => {
      try {
        const res = await fetch(`${SERVICE}/events`, { credentials: "omit", cache: "no-store", headers: { authorization: sessionKey }, signal: abort.signal });
        if (res.status === 401) {
          writeToken(null);
          setSessionKey(null);
          setView(null);
          return;
        }
        if (!res.ok || !res.body) throw new Error(String(res.status));
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          let cut = buffer.indexOf("\n");
          while (cut >= 0) {
            const line = buffer.slice(0, cut).trim();
            buffer = buffer.slice(cut + 1);
            if (line) setView(JSON.parse(line) as WorldsView);
            cut = buffer.indexOf("\n");
          }
        }
        throw new Error("closed");
      } catch {
        if (!abort.signal.aborted) retry = setTimeout(() => void listen(), 2000);
      }
    };
    void listen();
    return () => {
      abort.abort();
      if (retry) clearTimeout(retry);
    };
  }, [enabled, available, sessionKey]);

  const login = useCallback(async (personId: string) => {
    try {
      const res = await fetch(`${SERVICE}/login`, {
        method: "POST",
        credentials: "omit",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ personId }),
      });
      if (!res.ok) return false;
      const next = ((await res.json()) as { token: string }).token;
      writeToken(next);
      tokenRef.current = next;
      setSessionKey(next);
      return true;
    } catch {
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    writeToken(null);
    setSessionKey(null);
    setView(null);
  }, []);

  const act = useCallback(async (action: WorldsAction): Promise<WorldsReply> => {
    const current = tokenRef.current;
    if (!current) return { ok: false, reason: "no_session" };
    try {
      const res = await fetch(`${SERVICE}/act`, {
        method: "POST",
        credentials: "omit",
        headers: { "content-type": "application/json", authorization: current },
        body: JSON.stringify(action),
      });
      return (await res.json()) as WorldsReply;
    } catch {
      return { ok: false, reason: "offline" };
    }
  }, []);

  return { available, people, phrases, lawVersion, view, signedIn: sessionKey !== null, login, logout, act };
}
