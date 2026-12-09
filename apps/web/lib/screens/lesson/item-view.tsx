"use client";

import { Button } from "@evolum/ui/button";
import { Option, type OptionProps } from "@evolum/ui/option";
import { centsToCanonical } from "@evolum/items";
import { useId, useState, type CSSProperties, type FormEvent } from "react";
import { MoneyTray } from "../../components/input-modes/money-tray";
import { NumberLine } from "../../components/input-modes/number-line";
import type { FirstAnswer } from "../../local/profile-db";
import { Listen } from "../../speech/listen";
import { LessonFeedback } from "./lesson-chrome";
import { SageArt, SpokenWords, YouArt, yourTurnAt } from "./talk-art";
import "./talk.css";
import { answerLabel, explanationOf, firstAnswer, gradePlayable, type PlayableItem, type Verdict } from "./playable";

/**
 * How one option shows its state. "chosen": the check mark. "missed": chosen, but the answer was wrong; only the
 * outline of "your choice", never the check mark or the color of a right answer, and never red.
 */
export type ChoiceMark = "chosen" | "missed" | "none";

export function choiceMark(selected: boolean, wrong: boolean): ChoiceMark {
  if (!selected) return "none";
  return wrong ? "missed" : "chosen";
}

/** An answer option with its mark (lesson.css draws the "missed" dot). */
export function ChoiceOption({ mark, children, ...props }: Omit<OptionProps, "selected" | "className"> & { mark: ChoiceMark }) {
  return (
    <Option {...props} className="lesson-option" selected={mark === "chosen"} data-choice={mark === "missed" ? "missed" : undefined}>
      {mark === "missed" ? <span className="sr-only">Sua escolha: </span> : null}
      {children}
    </Option>
  );
}

type Gradable = Exclude<PlayableItem, { kind: "discernment" }>;

type Outcome = { readonly kind: "verdict"; readonly verdict: Verdict } | { readonly kind: "dont_know" };

export interface ItemViewProps {
  readonly item: Gradable;
  /** Receives the first answer of the slot (RN-28). Absent: nothing is recorded (História comprehension). */
  readonly onFirstAnswer?: (answer: FirstAnswer) => void;
  /** The slot already has its first answer (resumed): a new answer is only local. */
  readonly answered: boolean;
  readonly onNext: () => void;
  /** Title of a wrong answer; the Guardião asks "Ainda não. Quer uma pista?" (RF-44 CA2). */
  readonly incorrectTitle?: string;
}

/**
 * One knowledge item (RF-11): answer, "Não sei", feedback announced politely (CA4), "Tentar de novo" with the same
 * instance and only locally (CA2), "Seguir". No timer (I27, CA5).
 */
export function ItemView({ item, onFirstAnswer, answered, onNext, incorrectTitle = "Ainda não. Veja por quê:" }: ItemViewProps) {
  const [response, setResponse] = useState("");
  const [truth, setTruth] = useState<"true" | "false" | null>(null);
  const [reason, setReason] = useState<number | null>(null);
  const [sequence, setSequence] = useState<number[]>([]);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [unreadable, setUnreadable] = useState(false);
  const [recorded, setRecorded] = useState(answered);
  const [now, setNow] = useState(false);
  const inputId = useId();

  const type = item.kind === "generated" ? item.instance.itemType : item.item.item_type;
  const prompt = item.kind === "generated" ? item.instance.prompt : item.item.prompt;
  const locked = outcome !== null;
  const [tries, setTries] = useState(0);
  /** RF-64: a dynamic mode only on a generated numeric Item; the number_line needs the price and the money paid. */
  const mode = item.kind === "generated" && type === "numeric" ? item.inputMode : "keypad";
  const params = item.kind === "generated" ? item.instance.params : undefined;
  const numberLine =
    typeof params?.priceCents === "number" && typeof params.billCents === "number" ? { fromCents: params.priceCents, toCents: params.billCents } : null;
  const dynamicMode = mode === "money" || (mode === "number_line" && numberLine) ? mode : null;
  const wrong = outcome?.kind === "verdict" && !outcome.verdict.correct;

  const record = (raw: string | null, verdict: Verdict | null) => {
    if (recorded) return;
    setRecorded(true);
    onFirstAnswer?.(firstAnswer(item, raw, verdict));
  };

  const raw = (): string | null => {
    if (type === "true_false_reason") return truth !== null && reason !== null ? `${truth}|${reason}` : null;
    if (type === "sequence") return sequence.length === (item.kind === "authored" ? item.order.length : 0) ? sequence.join(",") : null;
    return response.trim() === "" ? null : response;
  };

  const submit = (event?: FormEvent) => {
    event?.preventDefault();
    const value = raw();
    if (value === null || locked) return;
    const verdict = gradePlayable(item, value);
    if (!verdict) {
      setUnreadable(true);
      return;
    }
    setUnreadable(false);
    record(value, verdict);
    setOutcome({ kind: "verdict", verdict });
  };

  const dontKnow = () => {
    if (locked) return;
    record(null, null);
    setOutcome({ kind: "dont_know" });
  };

  const tryAgain = () => {
    setTries((n) => n + 1);
    setResponse("");
    setTruth(null);
    setReason(null);
    setSequence([]);
    setOutcome(null);
  };

  const pad = (key: string) => {
    if (locked) return;
    setNow(true);
    setResponse((value) => (key === "⌫" ? value.slice(0, -1) : (value + key).slice(0, 12)));
  };
  const turn = yourTurnAt(prompt);
  const feedback =
    outcome?.kind === "verdict" && outcome.verdict.correct ? (
      <LessonFeedback kind="correct" title="Isso mesmo.">
        <p>{outcome.verdict.explanation}</p>
      </LessonFeedback>
    ) : outcome?.kind === "verdict" ? (
      <LessonFeedback kind="incorrect" title={incorrectTitle}>
        <p>{outcome.verdict.explanation}</p>
      </LessonFeedback>
    ) : outcome?.kind === "dont_know" ? (
      <LessonFeedback kind="info" title="Tudo bem. Veja como se faz:">
        <p>{explanationOf(item)}</p>
        <p className="mt-2 font-semibold">Resposta: {answerLabel(item)}</p>
      </LessonFeedback>
    ) : null;

  return (
    <form
      className={`talk flex flex-col gap-5${now ? " talk--now" : ""}`}
      onSubmit={submit}
      style={{ "--turn": `${turn.toFixed(2)}s` } as CSSProperties}
      data-result={outcome?.kind === "verdict" ? (outcome.verdict.correct ? "correct" : "incorrect") : outcome?.kind}
    >
      {/* O sábio fala primeiro (A conversa viva). Tocar no balão pula direto para a sua vez. */}
      <div className="talk__side talk__side--sage">
        <div className="talk__balloon talk__balloon--sage" onClick={() => setNow(true)}>
          <div className="talk__who">
            <span className="talk__kicker">Vizinho sábio diz</span>
            <Listen key={prompt} text={prompt} />
          </div>
          <h2 className="talk__prompt text-2xl font-semibold leading-snug whitespace-pre-line">
            <SpokenWords text={prompt} />
          </h2>
          {!locked ? (
            <div className="talk__asks">
              <Button variant="secondary" onClick={dontKnow}>
                <span aria-hidden="true">?</span>
                {dynamicMode ? "Não sei, me mostra" : "Não sei"}
              </Button>
            </div>
          ) : null}
          {feedback}
        </div>
        <div className="talk__figure">
          <SageArt />
          <span className="talk__name">Vizinho sábio</span>
        </div>
      </div>

      {/* Depois, a sua vez: você responde no seu balão. */}
      <div className="talk__side talk__side--you">
        <div className="talk__balloon talk__balloon--you">
          <span className="talk__kicker talk__kicker--you">{locked ? "Você respondeu" : "Você responde"}</span>

          {dynamicMode === "number_line" && numberLine ? (
            <NumberLine
              key={tries}
              fromCents={numberLine.fromCents}
              toCents={numberLine.toCents}
              disabled={locked}
              onChange={(cents) => setResponse(cents === null ? "" : centsToCanonical(cents))}
            />
          ) : null}
          {dynamicMode === "money" ? (
            <MoneyTray key={tries} disabled={locked} onChange={(cents) => setResponse(cents === null ? "" : centsToCanonical(cents))} />
          ) : null}

          {type === "numeric" && !dynamicMode ? (
            <div className="flex flex-col gap-2">
              <label htmlFor={inputId} className="sr-only">
                Sua resposta
              </label>
              <div className="lesson-field">
                <input
                  id={inputId}
                  inputMode="decimal"
                  autoComplete="off"
                  value={response}
                  disabled={locked}
                  placeholder="Sua resposta"
                  onChange={(e) => setResponse(e.target.value)}
                  aria-describedby={unreadable ? `${inputId}-hint` : undefined}
                  className="talk__display min-h-touch w-full rounded-xl border-2 border-line bg-surface px-4 py-3 text-xl"
                />
              </div>
              {!locked ? (
                <div className="talk__pad" role="group" aria-label="Teclado de números">
                  {["1", "2", "3", "4", "5", "6", "7", "8", "9", ",", "0", "⌫"].map((key) => (
                    <button key={key} type="button" className="talk__key" aria-label={key === "⌫" ? "Apagar" : undefined} onClick={() => pad(key)}>
                      {key}
                    </button>
                  ))}
                </div>
              ) : null}
              {unreadable ? (
                <p id={`${inputId}-hint`} className="text-lg">
                  Escreva só o número. Por exemplo: 6,50.
                </p>
              ) : null}
            </div>
          ) : null}
          {type === "choice" ? (
            <div role="group" aria-label="Escolha uma resposta" className="flex flex-col gap-2">
              {(item.kind === "generated" ? item.instance.options : (item.item.options ?? []).map((label, index) => ({ value: String(index), label }))).map((option) => (
                <ChoiceOption key={option.value} mark={choiceMark(response === option.value, wrong)} disabled={locked} onClick={() => setResponse(option.value)}>
                  {option.label}
                </ChoiceOption>
              ))}
            </div>
          ) : null}

          {type === "true_false_reason" && item.kind === "authored" ? (
            <>
              <div role="group" aria-label="Verdadeiro ou falso?" className="flex flex-col gap-2">
                <ChoiceOption mark={choiceMark(truth === "true", wrong)} disabled={locked} onClick={() => setTruth("true")}>
                  Verdadeiro
                </ChoiceOption>
                <ChoiceOption mark={choiceMark(truth === "false", wrong)} disabled={locked} onClick={() => setTruth("false")}>
                  Falso
                </ChoiceOption>
              </div>
              <p className="text-lg font-semibold">Por quê?</p>
              <div role="group" aria-label="Por quê?" className="flex flex-col gap-2">
                {(item.item.reasons ?? []).map((text, index) => (
                  <ChoiceOption key={text} mark={choiceMark(reason === index, wrong)} disabled={locked} onClick={() => setReason(index)}>
                    {text}
                  </ChoiceOption>
                ))}
              </div>
            </>
          ) : null}

          {type === "sequence" && item.kind === "authored" ? (
            <div className="flex flex-col gap-3">
              <p className="text-lg">Toque nos passos na ordem certa.</p>
              {sequence.length > 0 ? (
                <ol className="flex list-decimal flex-col gap-1 pl-6 text-lg">
                  {sequence.map((step) => (
                    <li key={step}>{item.item.steps?.[step]}</li>
                  ))}
                </ol>
              ) : null}
              <div role="group" aria-label="Passos" className="flex flex-col gap-2">
                {item.order
                  .filter((step) => !sequence.includes(step))
                  .map((step) => (
                    <Option className="lesson-option" key={step} disabled={locked} onClick={() => setSequence([...sequence, step])}>
                      {item.item.steps?.[step]}
                    </Option>
                  ))}
              </div>
              {sequence.length > 0 && !locked ? (
                <Button variant="quiet" onClick={() => setSequence([])}>
                  Recomeçar a ordem
                </Button>
              ) : null}
            </div>
          ) : null}

          {!locked ? (
            <Button type="submit" fullWidth disabled={raw() === null}>
              {dynamicMode ? "Conferir" : "Responder"}
            </Button>
          ) : (
            <div className="flex flex-col gap-3">
              {outcome.kind === "verdict" && !outcome.verdict.correct ? (
                <Button variant="secondary" fullWidth onClick={tryAgain}>
                  <span aria-hidden="true">↻</span>
                  Tentar de novo
                </Button>
              ) : null}
              <Button fullWidth onClick={onNext}>
                Seguir
              </Button>
            </div>
          )}
        </div>
        <div className="talk__figure">
          <YouArt />
          <span className="talk__name talk__name--you">Você</span>
        </div>
      </div>
    </form>
  );
}
