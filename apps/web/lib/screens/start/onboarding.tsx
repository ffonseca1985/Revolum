"use client";

import { Button } from "@evolum/ui/button";
import { Card } from "@evolum/ui/card";
import { Option } from "@evolum/ui/option";
import { useId, useState } from "react";
import { getSessionValue } from "../../local/meta-db";
import { savePersonalAnswer } from "../../local/personal";
import { writePrefs, type Prefs } from "../../local/profile-db";
import { applyFontSize } from "./font-size";
import { Travessia } from "./travessia";
import { SageReal } from "../world/art/people-real";
import { TreeReal } from "../world/art/tree-real";
import "../world/art/art.css";

/*
 * Onboarding (RF-03). Screen 1 comes before Day 1; screens 2 and 3 and the open question come after the first lesson,
 * before the "Guardar minha árvore" offer. Every screen has "Pular" (CA3). No question about religion, income,
 * health, mood, sleep or stress (CA1).
 */

const SIZES: { value: Prefs["font_size"]; label: string; className: string }[] = [
  { value: "A", label: "A", className: "text-lg" },
  { value: "A+", label: "A+", className: "text-xl" },
  { value: "A++", label: "A++", className: "text-2xl" },
];

/** Screen 1: "Como prefere aprender?" and text size with preview. */
export function OnboardingStart({ profileId, prefs, onDone }: { profileId: string; prefs: Prefs; onDone: (prefs: Prefs) => void }) {
  const [mode, setMode] = useState(prefs.learn_mode);
  const [size, setSize] = useState(prefs.font_size);
  const finish = async (change: Partial<Prefs>) => onDone(await writePrefs(profileId, { ...change, onboarding_start_seen: true }));
  const preview = SIZES.find((s) => s.value === size)?.className ?? "text-lg";
  // Chegada a Casa (proposta 12/12/2026): before the first question, the person sees where they are. Nothing stored;
  // the tree already has water (RN-13), so it is never bare. "Pular" stays reachable on the next screen (CA3).
  const [arrived, setArrived] = useState(false);
  // Proposta 10: the short Exodus prologue comes first, once, and can be skipped (nothing stored).
  const [crossed, setCrossed] = useState(prefs.travessia_seen);

  if (!crossed)
    return (
      <Travessia
        onDone={() => {
          setCrossed(true);
          void writePrefs(profileId, { travessia_seen: true });
        }}
      />
    );

  if (!arrived) {
    return (
      <div className="ev-glass flex flex-col items-center gap-4 rounded-3xl p-5 text-center">
        <div aria-hidden="true" className="flex w-full items-end justify-center gap-2">
          <span className="block w-24 shrink-0"><SageReal /></span>
          <span className="block w-56 max-w-[60%]"><TreeReal growth={{ axes: [], roots: 0 }} /></span>
        </div>
        <h2 className="text-2xl font-semibold">Esta é a sua Casa</h2>
        <p className="text-lg">Sua Árvore já tem água. Ela cresce com o que você praticar na vida, e nada do que crescer some.</p>
        <p className="text-lg">Daqui você sai para os lugares do mapa e volta para cá. Em cada lugar, a seta "Caminho sugerido" mostra por onde começar.</p>
        <Button onClick={() => setArrived(true)}>Continuar</Button>
      </div>
    );
  }

  return (
    <div className="ev-glass flex flex-col gap-5 rounded-3xl p-5">
      <h2 className="text-2xl font-semibold">Como prefere aprender?</h2>
      <div role="group" aria-label="Como prefere aprender?" className="flex flex-col gap-2">
        <Option selected={mode === "listen_and_read"} onClick={() => setMode("listen_and_read")}>
          Ouvir e ler
        </Option>
        <Option selected={mode === "read_only"} onClick={() => setMode("read_only")}>
          Só ler
        </Option>
      </div>
      <h3 className="text-xl font-semibold">Tamanho da letra</h3>
      <div role="group" aria-label="Tamanho da letra" className="grid grid-cols-3 gap-2">
        {SIZES.map((option) => (
          <Option
            key={option.value}
            selected={size === option.value}
            aria-label={`Letra ${option.label}`}
            onClick={() => {
              setSize(option.value);
              applyFontSize(option.value);
            }}
          >
            <span className={option.className}>{option.label}</span>
          </Option>
        ))}
      </div>
      <Card>
        <p className={preview}>Assim fica o texto das lições.</p>
      </Card>
      <Button fullWidth onClick={() => void finish({ learn_mode: mode, font_size: size })}>
        Continuar
      </Button>
      <Button variant="quiet" fullWidth onClick={() => void finish({})}>
        Pular
      </Button>
    </div>
  );
}

const FOCUS = ["Contas do dia a dia", "Dinheiro e golpes", "Lidar com emoções", "Conhecer a Bíblia", "Ainda não sei"];
const MINUTES = ["3 min", "5 min", "10 min", "Varia"];

function ChoiceScreen({ title, options, onDone }: { title: string; options: string[]; onDone: (choice: string | null) => void }) {
  const [choice, setChoice] = useState<string | null>(null);
  return (
    <div className="flex flex-col gap-5">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <div role="group" aria-label={title} className="flex flex-col gap-2">
        {options.map((option) => (
          <Option key={option} selected={choice === option} onClick={() => setChoice(option)}>
            {option}
          </Option>
        ))}
      </div>
      <Button fullWidth disabled={choice === null} onClick={() => onDone(choice)}>
        Continuar
      </Button>
      <Button variant="quiet" fullWidth onClick={() => onDone(null)}>
        Pular
      </Button>
    </div>
  );
}

/** RF-30 N6: what the offer says when the browser refused persistent storage. */
const NOT_PERSISTED = "Este celular pode apagar o que está guardado aqui quando faltar espaço. Com uma conta, sua árvore fica guardada.";

/** Screens 2 and 3, the open question and the "Guardar minha árvore" offer (accounts arrive in E7). */
export function OnboardingAfterLesson({ profileId, onDone }: { profileId: string; onDone: () => void }) {
  const [screen, setScreen] = useState<"focus" | "minutes" | "question" | "offer">("focus");
  const [text, setText] = useState("");
  const [persisted, setPersisted] = useState<boolean | undefined>(undefined);
  const fieldId = useId();

  if (screen === "focus") {
    return (
      <ChoiceScreen
        title="O que você quer melhorar primeiro?"
        options={FOCUS}
        onDone={(focus) => void writePrefs(profileId, focus ? { focus } : {}).then(() => setScreen("minutes"))}
      />
    );
  }
  if (screen === "minutes") {
    return (
      <ChoiceScreen
        title="Quanto tempo por dia?"
        options={MINUTES}
        onDone={(minutes) => void writePrefs(profileId, minutes ? { daily_minutes: minutes } : {}).then(() => setScreen("question"))}
      />
    );
  }
  if (screen === "question") {
    const next = async (save: boolean) => {
      if (save && text.trim()) await savePersonalAnswer(profileId, "life_change", text.trim());
      await writePrefs(profileId, { onboarding_after_lesson_seen: true });
      setPersisted(await getSessionValue<boolean>("storage_persisted"));
      setScreen("offer");
    };
    return (
      <div className="flex flex-col gap-5">
        <label htmlFor={fieldId} className="text-2xl font-semibold">
          O que você gostaria que mudasse na sua vida?
        </label>
        <p className="text-lg text-muted">Se quiser responder. Fica só neste celular.</p>
        <textarea id={fieldId} rows={4} value={text} onChange={(e) => setText(e.target.value)} className="rounded-xl border-2 border-line bg-surface p-3 text-lg" />
        <Button fullWidth onClick={() => void next(true)}>
          Continuar
        </Button>
        <Button variant="quiet" fullWidth onClick={() => void next(false)}>
          Pular
        </Button>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-5">
      <h2 className="text-2xl font-semibold">Quer guardar sua árvore? Crie sua conta.</h2>
      <p className="text-lg">Criar conta chega em breve. Por enquanto, tudo fica guardado só neste celular.</p>
      {persisted === false ? <p className="text-lg">{NOT_PERSISTED}</p> : null}
      <Button fullWidth onClick={onDone}>
        Agora não
      </Button>
    </div>
  );
}
