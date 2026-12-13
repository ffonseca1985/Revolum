"use client";

import type { PackWord } from "@evolum/content/domain";
import { useEffect, useRef } from "react";
import { PersonReal, TRAVELER } from "../world/art/people-real";
import { DesertReal } from "../world/art/desert-real";
import { SpokenWords } from "./talk-art";
import "../world/art/art.css";
import "./talk.css";
import "./desert-moment.css";

/**
 * A lembrança do deserto (fundador, 13/12/2026: "toda nova tarefa tem que passar por uma referência do Deserto antes,
 * porque é ali que a alma se eleva"; o mundo continua na grama). Before every Day, the whole screen becomes the
 * travessia's desert for a moment: the light rises, the wind carries sand, the traveler walks alone with a long
 * shadow, and a desert passage of the Bible appears word by word. "Seguir" opens the Day. Nothing is stored or counted
 * (I44). With Modo calmo or reduced motion, everything is simply there.
 */
export function DesertMoment({ desert, seed, onDone, go: label = "Seguir para a lição" }: { desert: NonNullable<PackWord["desert"]>; seed: number; onDone: () => void; go?: string }) {
  const go = useRef<HTMLButtonElement>(null);
  const words = desert.text.split(/\s+/).length;
  const at = 1.6 + words * 0.09 + 0.6;
  useEffect(() => {
    const id = setTimeout(() => go.current?.focus(), at * 1000);
    return () => clearTimeout(id);
  }, [at]);
  return (
    <section className="desert-moment" aria-label="Antes de começar, o deserto" style={{ ["--go-at" as string]: `${at.toFixed(2)}s` }}>
      <div className="desert-moment__land" aria-hidden="true">
        <DesertReal seed={seed} />
      </div>
      <div className="desert-moment__rays" aria-hidden="true" />
      <div className="desert-moment__light" aria-hidden="true" />
      <div className="desert-moment__sand" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => (
          <i key={i} style={{ top: `${55 + ((i * 37) % 40)}%`, animationDelay: `${(i * 0.53) % 6}s`, animationDuration: `${5 + (i % 5)}s` }} />
        ))}
      </div>
      <div className="desert-moment__walker" aria-hidden="true">
        <span className="desert-moment__steps" />
        <span className="desert-moment__person">
          <PersonReal look={TRAVELER} walking />
        </span>
      </div>
      {/* Foreground, nearer than everything: a boulder and an acacia in shadow, moving a little faster (depth). */}
      <svg className="desert-moment__fore" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path d="M-20 900 L-20 770 Q60 720 160 736 Q240 706 300 760 Q340 800 330 850 L360 900 Z" fill="#3b2416" />
        <path d="M-20 770 Q60 720 160 736 Q240 706 300 760" stroke="#8a5a36" strokeWidth="5" fill="none" opacity=".6" />
        <g fill="#2a1a10">
          <path d="M1390 900 C1392 820 1386 760 1400 700 L1408 700 C1402 760 1406 820 1410 900 Z" />
          <path d="M1404 712 C1370 690 1340 684 1300 660 M1404 712 C1440 690 1480 680 1520 664" stroke="#2a1a10" strokeWidth="8" fill="none" strokeLinecap="round" />
          <ellipse cx="1300" cy="652" rx="120" ry="20" />
          <ellipse cx="1500" cy="656" rx="130" ry="22" />
          <ellipse cx="1405" cy="640" rx="110" ry="18" />
        </g>
      </svg>
      <div className="desert-moment__words">
        <p className="desert-moment__kicker">Antes de começar, o deserto. É lá que a alma se eleva.</p>
        <blockquote className="desert-moment__verse">
          <SpokenWords text={desert.text} start={1.6} step={0.09} />
        </blockquote>
        <p className="desert-moment__cite">
          {desert.reference.display}
          {desert.adapted ? " (adaptado)" : ""}
        </p>
        <button ref={go} type="button" className="desert-moment__go" onClick={onDone}>
          {label}
        </button>
      </div>
    </section>
  );
}
