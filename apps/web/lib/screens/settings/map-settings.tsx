"use client";

import { useEffect, useId, useRef, useState } from "react";
import { writePrefs } from "../../local/profile-db";
import { PREFS_CHANGED } from "../../local/use-active-profile";
import { applyAjustes, setAjuste, useAjustes, type Ajustes } from "./settings-store";
import "./settings.css";

/**
 * Ajustes (fundador, 23/12/2026): a small gear in the bottom-left corner of the Mapa opens one sheet with the few
 * choices of the screen. Minimal by default; nothing here hides or moves the help button (I10): the sheet starts below
 * the header row, is not modal for the help pill, and Tab goes round the sheet and "Ajuda" only. Escape closes and the
 * focus goes back to the gear. Modo calmo reuses the profile preference (RF-28, prefs.calm_mode); it is not stored twice.
 */
export interface MapSettingsProps {
  /** The device profile; Modo calmo needs one (a visitor without profile has no preferences yet). */
  readonly profileId: string | null | undefined;
  readonly calm: boolean;
}

type Choice<T extends string> = readonly { readonly value: T; readonly label: string }[];

const LABELS: Choice<Ajustes["labels"]> = [
  { value: "poucos", label: "Poucos" },
  { value: "todos", label: "Todos" },
];
const CARDS: Choice<Ajustes["cards"]> = [
  { value: "compactos", label: "Compactos" },
  { value: "completos", label: "Completos" },
];
const SIZES: Choice<Ajustes["size"]> = [
  { value: "pequeno", label: "Pequeno" },
  { value: "medio", label: "Médio" },
  { value: "grande", label: "Grande" },
];
const RUN: Choice<Ajustes["run"]> = [
  { value: "devagar", label: "Devagar" },
  { value: "normal", label: "Normal" },
  { value: "rapida", label: "Rápida" },
];
const MINIMAP: Choice<Ajustes["minimap"]> = [
  { value: "mostrar", label: "Mostrar" },
  { value: "esconder", label: "Esconder" },
];
const CALM: Choice<"off" | "on"> = [
  { value: "off", label: "Desligado" },
  { value: "on", label: "Ligado" },
];

export function MapSettings({ profileId, calm }: MapSettingsProps) {
  const ajustes = useAjustes();
  const [open, setOpen] = useState(false);
  const [calmNow, setCalmNow] = useState<boolean | null>(null);
  const gear = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const calmShown = calmNow ?? calm;

  useEffect(() => applyAjustes(ajustes), [ajustes]);

  useEffect(() => {
    if (!open) return;
    sheet.current?.querySelector<HTMLInputElement>("input:checked")?.focus();
    /** Tab goes round the sheet and the help pill, which always stays reachable (I10); Escape closes. */
    const onKey = (e: KeyboardEvent) => {
      const box = sheet.current;
      const help = document.querySelector<HTMLElement>(".site-help");
      const at = document.activeElement;
      const ours = !!box && (box.contains(at) || at === help || at === document.body);
      if (!box || !ours) return;
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        setCalmNow(null);
        gear.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const inSheet = [...box.querySelectorAll<HTMLElement>("button, input:checked, a[href]")].filter((el) => !el.hasAttribute("disabled"));
      const ring = help ? [...inSheet, help] : inSheet;
      const i = ring.indexOf(at as HTMLElement);
      const next = e.shiftKey ? (i <= 0 ? ring.length - 1 : i - 1) : i === ring.length - 1 ? 0 : i + 1;
      e.preventDefault();
      ring[next]?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function close() {
    setOpen(false);
    setCalmNow(null);
    gear.current?.focus();
  }

  const changeCalm = (on: boolean) => {
    setCalmNow(on);
    if (on) document.documentElement.dataset.calm = "true";
    else delete document.documentElement.dataset.calm;
    if (!profileId) return;
    void writePrefs(profileId, { calm_mode: on }).then(() => window.dispatchEvent(new Event(PREFS_CHANGED)));
  };

  return (
    <>
      <button
        ref={gear}
        type="button"
        className="ajustes__gear"
        aria-label="Ajustes"
        title="Ajustes"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => (open ? close() : setOpen(true))}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3.2" />
          <path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7" />
          <circle cx="12" cy="12" r="6.4" />
        </svg>
      </button>

      {open ? (
        <div className="ajustes" onClick={(e) => e.target === e.currentTarget && close()}>
          <div ref={sheet} className="ajustes__sheet" role="dialog" aria-modal="false" aria-labelledby={titleId}>
            <div className="ajustes__head">
              <div>
                <h2 id={titleId} className="ajustes__title">
                  Ajustes
                </h2>
                <p className="ajustes__note">O botão Ajuda fica sempre no mesmo lugar.</p>
              </div>
              <button type="button" className="ajustes__close" onClick={close}>
                Fechar
              </button>
            </div>

            <Group
              name="ev-labels"
              legend="Nomes dos lugares"
              hint="Poucos: só o lugar perto de você. Os outros aparecem ao passar o dedo ou o mouse."
              choices={LABELS}
              value={ajustes.labels}
              onChange={(v) => setAjuste("labels", v)}
            />
            <Group
              name="ev-cards"
              legend="Cartões no mapa"
              hint="Compactos: botões pequenos, que abrem quando você toca."
              choices={CARDS}
              value={ajustes.cards}
              onChange={(v) => setAjuste("cards", v)}
            />
            <Group name="ev-size" legend="Tamanho do texto (mapa e lições)" choices={SIZES} value={ajustes.size} onChange={(v) => setAjuste("size", v)} />
            <Group
              name="ev-run"
              legend="Velocidade ao correr"
              hint="No mapa em 3D. Durante o jogo: [ e ] (ou 1, 2, 3), ou Shift + rolar."
              choices={RUN}
              value={ajustes.run}
              onChange={(v) => setAjuste("run", v)}
            />
            <Group
              name="ev-minimap"
              legend="Mapa pequeno"
              hint="Um mapa redondo do lugar onde você está, quando se aproxima da rua."
              choices={MINIMAP}
              value={ajustes.minimap}
              onChange={(v) => setAjuste("minimap", v)}
            />
            {profileId ? (
              <Group
                name="ev-calm"
                legend="Modo calmo"
                hint="Para todo movimento da tela. O mapa fica parado e plano."
                choices={CALM}
                value={calmShown ? "on" : "off"}
                onChange={(v) => changeCalm(v === "on")}
              />
            ) : null}

          </div>
        </div>
      ) : null}
    </>
  );
}

function Group<T extends string>({
  name,
  legend,
  hint,
  choices,
  value,
  onChange,
}: {
  name: string;
  legend: string;
  hint?: string;
  choices: Choice<T>;
  value: T;
  onChange: (value: T) => void;
}) {
  const hintId = useId();
  return (
    <fieldset className="ajustes__group" aria-describedby={hint ? hintId : undefined}>
      <legend className="ajustes__legend">{legend}</legend>
      <div className="ajustes__seg">
        {choices.map((c) => (
          <label key={c.value} className="ajustes__opt">
            <input type="radio" name={name} value={c.value} checked={value === c.value} onChange={() => onChange(c.value)} />
            <span>{c.label}</span>
          </label>
        ))}
      </div>
      {hint ? (
        <p id={hintId} className="ajustes__hint">
          {hint}
        </p>
      ) : null}
    </fieldset>
  );
}
