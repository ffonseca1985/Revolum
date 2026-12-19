"use client";

import type { PackWord } from "@evolum/content/domain";
import { useEffect, useRef } from "react";
import { CrossingArt } from "../planet/planet-art";
import { DesertReal } from "../world/art/desert-real";
import { SpokenWords } from "./talk-art";
import "../world/art/art.css";
import "../planet/planet.css";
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
  // The traveler crosses while the verse is read, and arrives when it ends: then the way on opens (19/12/2026).
  const at = Math.max(6, 1.6 + words * 0.09 + 0.6);
  useEffect(() => {
    const id = setTimeout(() => go.current?.focus(), at * 1000);
    return () => clearTimeout(id);
  }, [at]);
  return (
    <section className="desert-moment" aria-label="Antes de começar, o deserto" style={{ ["--go-at" as string]: `${at.toFixed(2)}s`, ["--walk" as string]: `${at.toFixed(2)}s`, ["--strides" as string]: Math.round(at / 0.58) }}>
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
          <CrossingArt />
        </span>
        <span className="desert-moment__oasis">
          <span className="desert-moment__oasis-glow" />
          <svg viewBox="0 0 260 170" width="260" height="170">
            <defs>
              <linearGradient id="dm-water" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#8fdde0" />
                <stop offset="1" stopColor="#2f8f9a" />
              </linearGradient>
            </defs>
            <path d="M88 148 C92 110 100 70 118 34" stroke="#6b4a2c" strokeWidth="7" fill="none" strokeLinecap="round" />
            <path d="M168 150 C166 120 160 92 148 66" stroke="#7a5535" strokeWidth="6" fill="none" strokeLinecap="round" />
            <g fill="#2f7a52">
              <path d="M118 34 C96 24 74 30 58 46 C80 40 98 40 118 36 Z" />
              <path d="M118 34 C102 14 82 8 62 12 C84 18 100 26 117 37 Z" />
              <path d="M118 34 C128 12 146 4 166 6 C148 16 134 26 120 37 Z" />
              <path d="M118 34 C140 26 164 32 178 50 C156 42 138 40 119 37 Z" />
              <path d="M148 66 C132 54 112 56 98 68 C116 64 132 64 148 68 Z" />
              <path d="M148 66 C156 48 172 42 190 44 C174 52 162 60 150 69 Z" />
              <path d="M148 66 C164 62 182 68 192 82 C176 76 162 72 149 69 Z" />
            </g>
            <ellipse cx="130" cy="152" rx="112" ry="15" fill="#6b9a5a" />
            <ellipse cx="130" cy="151" rx="92" ry="11" fill="url(#dm-water)" />
            <path d="M74 149 h40 M140 153 h44" stroke="#e6fbff" strokeWidth="2" strokeLinecap="round" opacity=".75" />
            <g fill="#3f8a4f">
              <path d="M30 154 q4 -16 8 0 q3 -12 6 0 z" />
              <path d="M214 156 q4 -18 8 0 q3 -12 7 0 z" />
            </g>
          </svg>
        </span>
      </div>
      {/* Foreground, nearer than everything: a boulder and an acacia in shadow, moving a little faster (depth). */}
      <svg className="desert-moment__fore" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path d="M-20 900 L-20 770 Q60 720 160 736 Q240 706 300 760 Q340 800 330 850 L360 900 Z" fill="#3b2416" />
        <path d="M-20 770 Q60 720 160 736 Q240 706 300 760" stroke="#8a5a36" strokeWidth="5" fill="none" opacity=".6" />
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
