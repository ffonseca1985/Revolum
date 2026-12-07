"use client";

import { Button } from "@evolum/ui/button";
import { Option, type OptionProps } from "@evolum/ui/option";
import { useId, useState, type FormEvent } from "react";
import type { FirstAnswer } from "../../local/profile-db";
import { Listen } from "../../speech/listen";
import { LessonFeedback } from "./lesson-chrome";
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
  const inputId = useId();

  const type = item.kind === "generated" ? item.instance.itemType : item.item.item_type;
  const prompt = item.kind === "generated" ? item.instance.prompt : item.item.prompt;
  const locked = outcome !== null;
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
    setResponse("");
    setTruth(null);
    setReason(null);
    setSequence([]);
    setOutcome(null);
  };

  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={submit}
      data-result={outcome?.kind === "verdict" ? (outcome.verdict.correct ? "correct" : "incorrect") : outcome?.kind}
    >
      <h2 className="text-2xl font-semibold leading-snug whitespace-pre-line">{prompt}</h2>
      <div className="flex">
        <Listen key={prompt} text={prompt} />
      </div>

      {type === "numeric" ? (
        <div className="flex flex-col gap-2">
          <label htmlFor={inputId} className="text-lg">
            Sua resposta
          </label>
          <div className="lesson-field">
          <input
            id={inputId}
            inputMode="decimal"
            autoComplete="off"
            value={response}
            disabled={locked}
            onChange={(e) => setResponse(e.target.value)}
            aria-describedby={unreadable ? `${inputId}-hint` : undefined}
            className="min-h-touch w-full rounded-xl border-2 border-line bg-surface px-4 py-3 text-xl"
          />
          </div>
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
        <div className="flex flex-col gap-3">
          <Button type="submit" fullWidth disabled={raw() === null}>
            Responder
          </Button>
          <Button variant="secondary" fullWidth onClick={dontKnow}>
            <span aria-hidden="true">?</span>
            Não sei
          </Button>
        </div>
      ) : null}

      {outcome?.kind === "verdict" && outcome.verdict.correct ? (
        <LessonFeedback kind="correct" title="Isso mesmo.">
          <p>{outcome.verdict.explanation}</p>
        </LessonFeedback>
      ) : null}
      {outcome?.kind === "verdict" && !outcome.verdict.correct ? (
        <LessonFeedback kind="incorrect" title={incorrectTitle}>
          <p>{outcome.verdict.explanation}</p>
        </LessonFeedback>
      ) : null}
      {outcome?.kind === "dont_know" ? (
        <LessonFeedback kind="info" title="Tudo bem. Veja como se faz:">
          <p>{explanationOf(item)}</p>
          <p className="mt-2 font-semibold">Resposta: {answerLabel(item)}</p>
        </LessonFeedback>
      ) : null}

      {locked ? (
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
      ) : null}
    </form>
  );
}
