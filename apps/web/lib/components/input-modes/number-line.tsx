"use client";

import { formatMoney } from "@evolum/items";
import { useState } from "react";
import "./input-modes.css";

/**
 * Lição dinâmica, modo `number_line` (RF-64, RN-163; Revisão 3.2.1, faixa P3). A straight line from the price to the
 * money paid; the person taps jumps and the traveler hops. A jump that would pass the money paid is not taken, with a
 * neutral sentence of position. Nothing is recorded before "Conferir": the Item's first answer is the total at that
 * moment (RF-64 CA1). Only taps, no drag nor hold (CA3); every target is at least 48 px; no sound, no count of hits.
 */
export interface NumberLineProps {
  readonly fromCents: number;
  readonly toCents: number;
  readonly disabled: boolean;
  /** Total of the jumps so far, in cents; `null` before the first jump. */
  readonly onChange: (totalCents: number | null) => void;
}

const JUMPS = [50, 100, 500, 1000] as const;
const W = 320;

export function NumberLine({ fromCents, toCents, disabled, onChange }: NumberLineProps) {
  const [jumps, setJumps] = useState<number[]>([]);
  const [note, setNote] = useState<string>(`Você está em ${formatMoney(fromCents)}. Escolha o tamanho do pulo.`);
  const position = fromCents + jumps.reduce((a, b) => a + b, 0);
  const span = Math.max(1, toCents - fromCents);
  const x = (cents: number) => 16 + ((cents - fromCents) / span) * (W - 32);
  const options = JUMPS.filter((j) => j <= span);

  const hop = (jump: number) => {
    if (position + jump > toCents) {
      setNote(`Esse pulo passa de ${formatMoney(toCents)}. Tente um pulo menor.`);
      return;
    }
    const next = [...jumps, jump];
    const at = position + jump;
    setJumps(next);
    onChange(at - fromCents);
    setNote(at === toCents ? `Chegou em ${formatMoney(toCents)}. Os pulos somam ${formatMoney(at - fromCents)}.` : `Agora você está em ${formatMoney(at)}.`);
  };

  const restart = () => {
    setJumps([]);
    onChange(null);
    setNote(`Você está em ${formatMoney(fromCents)}. Escolha o tamanho do pulo.`);
  };

  const arcs = jumps.map((jump, i) => {
    const before = fromCents + jumps.slice(0, i).reduce((a, b) => a + b, 0);
    const a = x(before);
    const b = x(before + jump);
    const h = Math.min(40, 12 + (b - a) * 0.3);
    return { key: i, d: `M${a} 64 Q${(a + b) / 2} ${64 - h * 2} ${b} 64`, mx: (a + b) / 2, my: 64 - h - 4, label: `+${formatMoney(jump).replace("R$ ", "")}` };
  });

  return (
    <div className="input-mode">
      <svg viewBox={`0 0 ${W} 96`} className="input-mode__line" role="img" aria-label={`Reta de ${formatMoney(fromCents)} até ${formatMoney(toCents)}. Você está em ${formatMoney(position)}.`}>
        <line x1="16" y1="64" x2={W - 16} y2="64" stroke="currentColor" strokeOpacity=".35" strokeWidth="4" strokeLinecap="round" />
        {[fromCents, toCents].map((c) => (
          <g key={c}>
            <line x1={x(c)} y1="56" x2={x(c)} y2="72" stroke="currentColor" strokeWidth="2" />
            <text x={x(c)} y="90" textAnchor="middle" fontSize="12" fontWeight="600" fill="currentColor">
              {formatMoney(c).replace("R$ ", "")}
            </text>
          </g>
        ))}
        {arcs.map((arc) => (
          <g key={arc.key}>
            <path d={arc.d} fill="none" stroke="var(--color-sun)" strokeWidth="3" strokeLinecap="round" />
            <text x={arc.mx} y={arc.my} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--color-attention)">
              {arc.label}
            </text>
          </g>
        ))}
        <circle cx={x(position)} cy="64" r="8" fill="var(--color-path-reason)" stroke="#fff" strokeWidth="2" />
      </svg>
      <p className="input-mode__note" aria-live="polite">
        {note}
      </p>
      {!disabled ? (
        <div role="group" aria-label="Tamanho do pulo" className="input-mode__choices">
          {options.map((jump) => (
            <button key={jump} type="button" className="input-mode__chip" onClick={() => hop(jump)} disabled={position >= toCents}>
              + {formatMoney(jump).replace("R$ ", "")}
            </button>
          ))}
          {jumps.length > 0 ? (
            <button type="button" className="input-mode__chip input-mode__chip--quiet" onClick={restart}>
              Recomeçar
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
