"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { COMMON_LAW, PHRASES, refusalText, type WorldsAction, type WorldsRules, type WorldsSession, type WorldsView } from "./worlds-session";
import "./worlds.css";

/** How long a ready phrase stays over the character. */
export const PHRASE_MS = 7000;

/** Re-renders while a phrase is showing, so it goes away by itself; nothing ticks when no one speaks. */
export function usePhraseClock(session: WorldsSession): number {
  const [now, setNow] = useState(() => Date.now());
  const latest = Math.max(0, ...(session.view?.characters.map((c) => (c.phrase ? c.phraseAt : 0)) ?? [0]));
  useEffect(() => {
    if (!latest) return;
    const left = latest + PHRASE_MS - Date.now();
    if (left <= 0) return;
    const id = setTimeout(() => setNow(Date.now()), left + 50);
    return () => clearTimeout(id);
  }, [latest]);
  return now;
}

type Tab = "aqui" | "meu" | "recados";

/**
 * The test panel of Muitos Mundos (proposta 19): who is this browser, the place you are in (items, "Me ensina isso?",
 * ready phrases, gifts, leave, block, report), your world (invitation, entry by code, what to show, house rules,
 * blocks) and what waits for you (visit requests, approvals, wishes, gifts, recommendations by affinity).
 * Never "online", never the last time seen, never a count of visits, friends or gifts. Every permission comes from the
 * service. When the service is not running the panel does not exist and the planet is the same as always.
 */
export function WorldsPanel({ session }: { session: WorldsSession }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const { available, view } = session;
  if (!available) return null;
  const visiting = view?.role === "visitor";
  return (
    <section className="worlds" data-open={open || undefined} aria-label="Muitos Mundos, teste">
      <button type="button" className="worlds__toggle" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((o) => !o)}>
        <span className="worlds__globe" aria-hidden="true" style={{ background: view?.place.color ?? "#0b7a6e" }} />
        {view ? (visiting ? `No ${view.place.name}` : "Meu mundo") : "Muitos Mundos"}
        {view && hasNews(view) ? <span className="worlds__news" aria-label="Tem recado para você" /> : null}
      </button>
      {/* What is being read, typed or answered belongs to one place: changing place starts the body again. */}
      {open ? <PanelBody key={view?.place.worldId ?? "out"} session={session} panelId={panelId} /> : null}
    </section>
  );
}

/** Something waits for an answer. A dot, never a number (proposta 18, section 5). */
function hasNews(view: WorldsView): boolean {
  return view.requests.length + view.approved.length + view.wishes.length + view.gifts.length > 0;
}

type Entry = { readonly kind: "code"; readonly code: string } | { readonly kind: "approved"; readonly worldId: string; readonly name: string };
type Run = (action: WorldsAction, done?: (code?: string) => void) => Promise<void>;

function PanelBody({ session, panelId }: { session: WorldsSession; panelId: string }) {
  const { people, signedIn, view } = session;
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [entry, setEntry] = useState<Entry | null>(null);
  const [tab, setTab] = useState<Tab>("aqui");

  /** Runs one action; a refusal is said in the words of refusalText, never as the raw reason. */
  const run: Run = async (action, done) => {
    setBusy(true);
    setNote(null);
    try {
      const reply = await session.act(action);
      if (reply.ok) done?.(reply.code);
      else setNote(refusalText(reply.reason));
    } finally {
      setBusy(false);
    }
  };

  if (!signedIn) {
    return (
      <div id={panelId} className="worlds__panel">
        <p className="worlds__kicker">Muitos Mundos · teste com pessoas fictícias</p>
        <h2 className="worlds__title">Quem é você neste navegador?</h2>
        <div className="worlds__people">
          {people.map((p) => (
            <button
              key={p.id}
              type="button"
              className="worlds__person"
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                await session.login(p.id);
                setBusy(false);
              }}
            >
              <span className="worlds__dot" aria-hidden="true" style={{ background: p.color }} />
              {p.name}
            </button>
          ))}
        </div>
        <p className="worlds__hint">Cada aba pode ser uma pessoa diferente.</p>
      </div>
    );
  }

  if (!view) {
    return (
      <div id={panelId} className="worlds__panel">
        <p className="worlds__hint">Abrindo o seu mundo…</p>
      </div>
    );
  }

  // Before any entry, the common law; "Voltar" goes back without entering.
  if (entry) {
    const accept: WorldsAction =
      entry.kind === "code"
        ? { type: "enter_with_code", code: entry.code, lawVersion: session.lawVersion }
        : { type: "enter_approved", worldId: entry.worldId, lawVersion: session.lawVersion };
    return (
      <div id={panelId} className="worlds__panel">
        <p className="worlds__kicker">{entry.kind === "approved" ? `Antes de entrar no ${entry.name}` : "Antes de entrar"}</p>
        <div className="worlds__law" role="group" aria-labelledby={`${panelId}-law`}>
          <h2 id={`${panelId}-law`} className="worlds__law-title">
            A Lei comum, igual em todos os mundos
          </h2>
          <ol className="worlds__law-list">
            {COMMON_LAW.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ol>
          <div className="worlds__row">
            <button type="button" className="worlds__go" disabled={busy} onClick={() => void run(accept).then(() => setEntry(null))}>
              Aceito e entro
            </button>
            <button type="button" className="worlds__quiet" onClick={() => setEntry(null)}>
              Voltar
            </button>
          </div>
        </div>
        {note ? <Note>{note}</Note> : null}
      </div>
    );
  }

  const visiting = view.role === "visitor";
  const tabs: [Tab, string][] = [
    ["aqui", visiting ? "Aqui" : "Agora"],
    ["meu", "Meu mundo"],
    ["recados", "Recados"],
  ];

  return (
    <div id={panelId} className="worlds__panel">
      <p className="worlds__kicker">Muitos Mundos · teste com pessoas fictícias</p>
      <h2 className="worlds__title">
        {visiting ? (
          <>
            Você está no <span style={{ color: view.place.color }}>{view.place.name}</span>
          </>
        ) : (
          <>Você é {view.me.name}, no seu mundo</>
        )}
      </h2>
      {visiting ? (
        <button type="button" className="worlds__home" disabled={busy} onClick={() => void run({ type: "leave" })}>
          Voltar para casa
        </button>
      ) : null}

      <div className="worlds__tabs" role="tablist" aria-label="Partes do painel">
        {tabs.map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} className="worlds__tab" onClick={() => setTab(id)}>
            {label}
            {id === "recados" && hasNews(view) ? <span className="worlds__news" aria-hidden="true" /> : null}
          </button>
        ))}
      </div>

      {tab === "aqui" ? <Here view={view} busy={busy} run={run} /> : null}
      {tab === "meu" ? <Mine view={view} busy={busy} run={run} onCode={(code) => setEntry({ kind: "code", code })} panelId={panelId} /> : null}
      {tab === "recados" ? <Waiting view={view} busy={busy} run={run} onEnter={(worldId, name) => setEntry({ kind: "approved", worldId, name })} /> : null}

      {note ? <Note>{note}</Note> : null}

      <button type="button" className="worlds__switch" onClick={session.logout}>
        Trocar de pessoa
      </button>
    </div>
  );
}

function Note({ children }: { children: ReactNode }) {
  return (
    <p className="worlds__note" role="status">
      {children}
    </p>
  );
}

/** Steps of an item, folded until asked for. */
function Steps({ steps }: { steps: readonly string[] }) {
  const [shown, setShown] = useState(false);
  return (
    <>
      <button type="button" className="worlds__link" aria-expanded={shown} onClick={() => setShown((s) => !s)}>
        {shown ? "Esconder o passo a passo" : "Ver o passo a passo"}
      </button>
      {shown ? (
        <ol className="worlds__steps">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      ) : null}
    </>
  );
}

function Phrases({ view, busy, run }: { view: WorldsView; busy: boolean; run: Run }) {
  if (!view.may.talk) return null;
  return (
    <div className="worlds__block">
      <h3 className="worlds__sub">Falar</h3>
      <div className="worlds__phrases">
        {Object.entries(PHRASES).map(([id, text]) => (
          <button key={id} type="button" className="worlds__phrase" disabled={busy} onClick={() => void run({ type: "say", phrase: id })}>
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Asks before doing something that changes another person's day: block and report. */
function Confirm({ label, question, yes, busy, onYes }: { label: string; question: string; yes: string; busy: boolean; onYes: () => void }) {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return (
      <button type="button" className="worlds__link worlds__link--quiet" onClick={() => setAsking(true)}>
        {label}
      </button>
    );
  }
  return (
    <div className="worlds__confirm">
      <p className="worlds__hint">{question}</p>
      <div className="worlds__row">
        <button
          type="button"
          className="worlds__go"
          disabled={busy}
          onClick={() => {
            setAsking(false);
            onYes();
          }}
        >
          {yes}
        </button>
        <button type="button" className="worlds__quiet" onClick={() => setAsking(false)}>
          Cancelar
        </button>
      </div>
    </div>
  );
}

function GiftPicker({ toId, items, busy, run }: { toId: string; items: readonly { readonly id: string; readonly label: string }[]; busy: boolean; run: Run }) {
  const [chosen, setChosen] = useState(items[0]?.id ?? "");
  return (
    <div className="worlds__row">
      <select className="worlds__input worlds__select" aria-label="Item para oferecer" value={chosen} onChange={(e) => setChosen(e.target.value)}>
        {items.map((item) => (
          <option key={item.id} value={item.id}>
            {item.label}
          </option>
        ))}
      </select>
      <button type="button" className="worlds__go" disabled={busy || !chosen} onClick={() => void run({ type: "offer", exhibitId: chosen, toId })}>
        Oferecer
      </button>
    </div>
  );
}

/** The place where you are now: as a visitor, the host's items; at home, the people visiting you. */
function Here({ view, busy, run }: { view: WorldsView; busy: boolean; run: Run }) {
  const visiting = view.role === "visitor";
  const guests = view.characters.filter((c) => c.id !== view.me.id && c.id !== view.place.hostId);
  // Only what I made myself can be given: a copy I received is given only by its author (ADR).
  const mineToGive = view.mine.exhibits.filter((e) => e.exposed && e.taughtBy === null);

  if (visiting) {
    return (
      <>
        <div className="worlds__block">
          <h3 className="worlds__sub">O que este mundo mostra</h3>
          {view.exhibits.length === 0 ? <p className="worlds__hint">Este mundo ainda não mostra nada.</p> : null}
          <ul className="worlds__items">
            {view.exhibits.map((e) => (
              <li key={e.id} className="worlds__item">
                <strong className="worlds__item-title">{e.label}</strong>
                {e.learned ? <span className="worlds__hint">Aprendido com outra pessoa</span> : null}
                <Steps steps={e.steps} />
                {e.asked ? (
                  <span className="worlds__hint">Você já fez este pedido.</span>
                ) : (
                  <button type="button" className="worlds__quiet" disabled={busy} onClick={() => void run({ type: "ask_to_learn", exhibitId: e.id })}>
                    Me ensina isso?
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
        <Phrases view={view} busy={busy} run={run} />
        {view.may.gift && mineToGive.length > 0 ? (
          <div className="worlds__block">
            <h3 className="worlds__sub">Oferecer algo seu ao dono</h3>
            <GiftPicker toId={view.place.hostId} items={mineToGive} busy={busy} run={run} />
          </div>
        ) : null}
        <div className="worlds__block worlds__safety">
          <Confirm
            label="Bloquear este mundo"
            question="Você sai agora e não volta a ver este mundo. Quem foi bloqueado não é avisado."
            yes="Bloquear"
            busy={busy}
            onYes={() => void run({ type: "block", personId: view.place.hostId })}
          />
          <Confirm
            label="Denunciar"
            question="A denúncia vai para a equipe do Evolum, nunca para o dono do mundo."
            yes="Enviar denúncia"
            busy={busy}
            onYes={() => void run({ type: "report" })}
          />
        </div>
      </>
    );
  }

  return (
    <>
      <div className="worlds__block">
        <h3 className="worlds__sub">Quem está visitando</h3>
        {guests.length === 0 ? <p className="worlds__hint">Ninguém visitando agora. Seu boneco recebe quem vier, mesmo com você fora.</p> : null}
        <ul className="worlds__items">
          {guests.map((g) => (
            <li key={g.id} className="worlds__item">
              <strong className="worlds__item-title">
                <span className="worlds__dot" aria-hidden="true" style={{ background: g.color }} /> {g.name}
              </strong>
              {view.may.gift && mineToGive.length > 0 ? <GiftPicker toId={g.id} items={mineToGive} busy={busy} run={run} /> : null}
              <div className="worlds__row">
                <button type="button" className="worlds__quiet" disabled={busy} onClick={() => void run({ type: "end_visit", visitorId: g.id })}>
                  Encerrar a visita
                </button>
              </div>
              <Confirm
                label={`Bloquear ${g.name}`}
                question={`${g.name} sai agora e não volta. Ninguém é avisado do bloqueio.`}
                yes="Bloquear"
                busy={busy}
                onYes={() => void run({ type: "block", personId: g.id })}
              />
            </li>
          ))}
        </ul>
      </div>
      <Phrases view={view} busy={busy} run={run} />
    </>
  );
}

const RULES: readonly (readonly [keyof WorldsRules, string])[] = [
  ["open", "Aberto a quem eu convidar"],
  ["recommendable", "Meu mundo pode ser recomendado"],
  ["acceptsGifts", "Aceito presentes"],
  ["acceptsTalk", "Aceito falas prontas"],
];

/** Your world: invitation, entry by code, what you show, house rules and blocks. */
function Mine({ view, busy, run, onCode, panelId }: { view: WorldsView; busy: boolean; run: Run; onCode: (code: string) => void; panelId: string }) {
  const [code, setCode] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const rules = view.mine.rules;

  return (
    <>
      {view.role === "owner" ? (
        <>
          <div className="worlds__block">
            <h3 className="worlds__sub">Convidar alguém</h3>
            {code ? (
              <p className="worlds__code">
                <span className="worlds__code-value">{code}</span>
                <span className="worlds__hint">Vale uma vez, por um dia. Entregue a quem você conhece.</span>
              </p>
            ) : (
              <button type="button" className="worlds__quiet" disabled={busy} onClick={() => void run({ type: "invite" }, (c) => c && setCode(c))}>
                Criar convite
              </button>
            )}
          </div>
          <form
            className="worlds__block"
            onSubmit={(e) => {
              e.preventDefault();
              if (typed.trim()) onCode(typed.trim());
            }}
          >
            <label className="worlds__sub" htmlFor={`${panelId}-code`}>
              Entrar com um código
            </label>
            <div className="worlds__row">
              <input
                id={`${panelId}-code`}
                className="worlds__input"
                value={typed}
                onChange={(e) => setTyped(e.target.value.toUpperCase())}
                autoComplete="off"
                spellCheck={false}
                maxLength={16}
                placeholder="Ex.: 3FA2C9D1"
              />
              <button type="submit" className="worlds__go" disabled={!typed.trim()}>
                Entrar
              </button>
            </div>
          </form>
        </>
      ) : (
        <p className="worlds__hint">Para convidar ou entrar com código, volte para casa.</p>
      )}

      <div className="worlds__block">
        <h3 className="worlds__sub">O que meu mundo mostra</h3>
        <p className="worlds__hint">Quem visita vê só o que está marcado. O app impede copiar sem oferta, mas não impede uma foto da tela.</p>
        <ul className="worlds__items">
          {view.mine.exhibits.map((e) => (
            <li key={e.id} className="worlds__item">
              <label className="worlds__check">
                <input type="checkbox" checked={e.exposed} disabled={busy} onChange={(ev) => void run({ type: "expose", exhibitId: e.id, exposed: ev.target.checked })} />
                <span>
                  <strong className="worlds__item-title">{e.label}</strong>
                  {e.taughtBy ? <span className="worlds__hint"> · aprendido com {e.taughtBy}</span> : null}
                </span>
              </label>
              <Steps steps={e.steps} />
            </li>
          ))}
        </ul>
      </div>

      <div className="worlds__block">
        <h3 className="worlds__sub">Regras da casa</h3>
        <p className="worlds__hint">A Lei comum vale sempre e você não pode desligá-la.</p>
        {RULES.map(([key, label]) => (
          <label key={key} className="worlds__check">
            <input type="checkbox" checked={rules[key]} disabled={busy} onChange={(ev) => void run({ type: "rules", rules: { ...rules, [key]: ev.target.checked } })} />
            <span>{label}</span>
          </label>
        ))}
      </div>

      {view.mine.blocked.length > 0 ? (
        <div className="worlds__block">
          <h3 className="worlds__sub">Bloqueados por você</h3>
          <ul className="worlds__items">
            {view.mine.blocked.map((b) => (
              <li key={b.id} className="worlds__row">
                <span>{b.name}</span>
                <button type="button" className="worlds__quiet" disabled={busy} onClick={() => void run({ type: "unblock", personId: b.id })}>
                  Desbloquear
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </>
  );
}

/** The reason in words, never a score; no name, age or city (proposta 18, section 2.1). */
function reasonOf(r: { canLearn: readonly string[]; canTeach: readonly string[]; inCommon: readonly string[] }): string {
  const list = (topics: readonly string[]) => topics.join(", ");
  if (r.canLearn.length > 0) return `Um mundo que ensina ${list(r.canLearn)}, que você quer aprender.`;
  if (r.canTeach.length > 0) return `Um mundo que quer aprender ${list(r.canTeach)}, que você sabe ensinar.`;
  return `Um mundo que também gosta de ${list(r.inCommon)}.`;
}

/** Everything that waits for an answer from you, and the worlds recommended by affinity (with the reason, no score). */
function Waiting({ view, busy, run, onEnter }: { view: WorldsView; busy: boolean; run: Run; onEnter: (worldId: string, name: string) => void }) {
  const nothing = !hasNews(view) && view.recommendations.length === 0;
  return (
    <>
      {nothing ? <p className="worlds__hint">Nada esperando por você.</p> : null}

      {view.requests.map((r) => (
        <div key={r.requesterId} className="worlds__card">
          <p>{r.name} pediu para visitar o seu mundo.</p>
          <div className="worlds__row">
            <button type="button" className="worlds__go" disabled={busy} onClick={() => void run({ type: "answer", requesterId: r.requesterId, accept: true })}>
              Aceitar
            </button>
            <button type="button" className="worlds__quiet" disabled={busy} onClick={() => void run({ type: "answer", requesterId: r.requesterId, accept: false })}>
              Agora não
            </button>
          </div>
        </div>
      ))}

      {view.approved.map((a) => (
        <div key={a.worldId} className="worlds__card">
          <p>Você pode visitar o {a.name}.</p>
          <button type="button" className="worlds__go" disabled={busy || view.role !== "owner"} onClick={() => onEnter(a.worldId, a.name)}>
            Entrar
          </button>
        </div>
      ))}

      {view.wishes.map((w) => (
        <div key={`${w.fromId}-${w.exhibitId}`} className="worlds__card">
          <p>
            {w.name} perguntou “Me ensina isso?” sobre <strong>{w.label}</strong>.
          </p>
          <div className="worlds__row">
            <button type="button" className="worlds__go" disabled={busy} onClick={() => void run({ type: "offer", exhibitId: w.exhibitId, toId: w.fromId })}>
              Oferecer
            </button>
            <button type="button" className="worlds__quiet" disabled={busy} onClick={() => void run({ type: "dismiss_wish", exhibitId: w.exhibitId, fromId: w.fromId })}>
              Agora não
            </button>
          </div>
        </div>
      ))}

      {view.gifts.map((g) => (
        <div key={g.id} className="worlds__card worlds__card--gift">
          <p>
            {g.from} quer te dar uma cópia de <strong>{g.label}</strong>. Fica no seu mundo com o nome de quem ensinou.
          </p>
          <div className="worlds__row">
            <button type="button" className="worlds__go" disabled={busy} onClick={() => void run({ type: "answer_gift", giftId: g.id, accept: true })}>
              Aceitar
            </button>
            <button type="button" className="worlds__quiet" disabled={busy} onClick={() => void run({ type: "answer_gift", giftId: g.id, accept: false })}>
              Agora não
            </button>
          </div>
        </div>
      ))}

      {view.recommendations.length > 0 ? (
        <div className="worlds__block">
          <h3 className="worlds__sub">Mundos que combinam com você</h3>
          {view.recommendations.map((r) => (
            <div key={r.worldId} className="worlds__card">
              <p>{reasonOf(r)}</p>
              {r.asked ? (
                <span className="worlds__hint">Você já fez este pedido.</span>
              ) : (
                <button type="button" className="worlds__quiet" disabled={busy} onClick={() => void run({ type: "ask", worldId: r.worldId })}>
                  Pedir para visitar
                </button>
              )}
            </div>
          ))}
        </div>
      ) : null}
    </>
  );
}
