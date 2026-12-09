"use client";

import { formatMoney } from "@evolum/items";
import { useState } from "react";
import "./input-modes.css";

/**
 * Lição dinâmica, modo `money` (RF-64, RN-163; Revisão 3.2.1, faixa P3). The person taps notes and coins to build the
 * value in the hand; tapping what is in the hand gives it back; the total is written in text. Simple shapes with the
 * value written, never a picture of a real note (CA7). Nothing is recorded before "Conferir" (CA1); before it, the
 * sentences say only the total, never "certo" or "errado" (CA4).
 */
export interface MoneyTrayProps {
  readonly disabled: boolean;
  readonly onChange: (totalCents: number | null) => void;
}

const MONEY = [
  { cents: 1000, kind: "note" },
  { cents: 500, kind: "note" },
  { cents: 200, kind: "note" },
  { cents: 100, kind: "coin" },
  { cents: 50, kind: "coin" },
] as const;

const label = (cents: number) => formatMoney(cents).replace(",00", "");

export function MoneyTray({ disabled, onChange }: MoneyTrayProps) {
  const [hand, setHand] = useState<number[]>([]);
  const total = hand.reduce((a, b) => a + b, 0);

  const update = (next: number[]) => {
    const sorted = [...next].sort((a, b) => b - a);
    setHand(sorted);
    onChange(sorted.length ? sorted.reduce((a, b) => a + b, 0) : null);
  };

  return (
    <div className="input-mode">
      <div className="input-mode__hand">
        <p className="input-mode__hand-title">
          Na sua mão: <strong aria-live="polite">{formatMoney(total)}</strong>
        </p>
        <div role="group" aria-label="Dinheiro na sua mão. Toque para devolver." className="input-mode__choices">
          {hand.length === 0 ? <span className="input-mode__empty">Toque no dinheiro do caixa para pegar.</span> : null}
          {hand.map((cents, i) => (
            <button
              key={`${cents}-${i}`}
              type="button"
              disabled={disabled}
              className={`input-mode__money input-mode__money--${MONEY.find((m) => m.cents === cents)?.kind}`}
              aria-label={`Devolver ${label(cents)}`}
              onClick={() => update(hand.filter((_, j) => j !== i))}
            >
              {label(cents)}
            </button>
          ))}
        </div>
      </div>
      {!disabled ? (
        <div role="group" aria-label="No caixa. Toque para pegar." className="input-mode__tray">
          {MONEY.map((m) => (
            <button
              key={m.cents}
              type="button"
              className={`input-mode__money input-mode__money--${m.kind}`}
              aria-label={`Pegar ${label(m.cents)}`}
              onClick={() => update([...hand, m.cents])}
            >
              {label(m.cents)}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
