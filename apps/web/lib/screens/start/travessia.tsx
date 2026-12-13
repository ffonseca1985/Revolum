"use client";

import { Button } from "@evolum/ui/button";
import { useState } from "react";
import { MestreTalk, type MestreLine } from "../lesson/mestre-talk";
import { DesertReal } from "../world/art/desert-real";
import "../world/art/art.css";
import "./travessia.css";

/**
 * A travessia (proposta 10, 13/12/2026): a short prologue told by the Mestre, before Casa. First Israel's story, with
 * its own references (Êxodo 1, 3 e 14), then a clear line that the traveler's journey is another one: leave Casa,
 * practice, come back with a tool. The passage is already open (graça na chegada). Everything can be skipped, nothing
 * is stored, and slavery is never a challenge or a mechanic. Retold text, draft for the evangelical Reviewer [V].
 */
const EGITO: MestreLine[] = [
  { text: "Antes de começar, uma história antiga, que a Bíblia conta." },
  { text: "O povo de Israel vivia como escravo no Egito. Trabalhava duro, sem descanso e sem escolha.", cite: "Êxodo 1:13-14", tone: "historia" },
  { text: "Deus viu o sofrimento do povo, ouviu o seu clamor e decidiu tirá-lo de lá.", cite: "Êxodo 3:7-8", tone: "historia" },
];

const SAIDA: MestreLine[] = [
  { text: "Na saída, o mar se abriu, e o povo atravessou a pé, em terra seca.", cite: "Êxodo 14:21-22", tone: "historia" },
  { text: "Essa é a história de Israel. A sua travessia é outra: sair de Casa, praticar algo que ajuda na vida e voltar com uma ferramenta." },
  { text: "A passagem já está aberta para você. Ninguém precisa merecer a entrada." },
];

export function Travessia({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState<"egito" | "saida">("egito");
  return (
    <div className="travessia" data-step={step}>
      {/* Mais dimensão (13/12/2026): the scene fills the whole screen behind the Mestre, and slowly comes closer. */}
      <div key={`bg-${step}`} className="travessia__bg" aria-hidden="true">
        {step === "egito" ? <EgitoArt /> : <MarArt />}
      </div>
      {step === "egito" ? (
        <MestreTalk key="egito" lines={EGITO} label="Prólogo: a escravidão no Egito">
          <Button fullWidth onClick={() => setStep("saida")}>
            Continuar a história
          </Button>
          <Button variant="secondary" fullWidth onClick={onDone}>
            Pular a história
          </Button>
        </MestreTalk>
      ) : (
        <MestreTalk key="saida" lines={SAIDA} label="A saída: a passagem se abre">
          <Button fullWidth onClick={onDone}>
            Atravessar
          </Button>
        </MestreTalk>
      )}
    </div>
  );
}

/** Egypt: the Nile valley at the edge of the desert, pyramids in the haze, mud bricks drying. No suffering on screen. */
function EgitoArt() {
  return (
    <div className="travessia__frame">
      <DesertReal seed={3} mountains={false} />
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className="travessia__over">
        <defs>
          <linearGradient id="eg-lit" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#c98b4f" />
            <stop offset="1" stopColor="#e8b77a" />
          </linearGradient>
          <linearGradient id="eg-shade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#9c6438" />
            <stop offset="1" stopColor="#8a5530" />
          </linearGradient>
          <linearGradient id="eg-nile" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7fb6c9" />
            <stop offset="1" stopColor="#3f7d98" />
          </linearGradient>
          <linearGradient id="eg-haze" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f3d6ac" stopOpacity="0" />
            <stop offset="1" stopColor="#f3d6ac" stopOpacity=".75" />
          </linearGradient>
        </defs>
        <g opacity=".6">
          <path d="M140 528 L300 380 L460 528 Z" fill="url(#eg-lit)" />
          <path d="M300 380 L460 528 L380 528 Z" fill="url(#eg-shade)" />
        </g>
        <path d="M380 530 L640 270 L900 530 Z" fill="url(#eg-lit)" />
        <path d="M640 270 L900 530 L760 530 Z" fill="url(#eg-shade)" />
        {Array.from({ length: 14 }, (_, i) => (
          <path key={i} d={`M${398 + i * 18} ${512 - i * 18} L${882 - i * 18} ${512 - i * 18}`} stroke="#7a4a26" strokeOpacity=".18" strokeWidth="2" />
        ))}
        <path d="M880 532 L1010 400 L1140 532 Z" fill="url(#eg-lit)" />
        <path d="M1010 400 L1140 532 L1075 532 Z" fill="url(#eg-shade)" />
        <rect y="440" width="1600" height="100" fill="url(#eg-haze)" />
        <path d="M-20 640 Q400 610 800 632 T1620 618 L1620 676 Q1200 690 800 680 T-20 690 Z" fill="url(#eg-nile)" />
        <path d="M-20 640 Q400 610 800 632 T1620 618" stroke="#d9f0f5" strokeOpacity=".6" strokeWidth="3" fill="none" />
        {Array.from({ length: 40 }, (_, i) => (
          <path key={i} d={`M${i * 41} 690 q-4 -22 3 -38 M${i * 41 + 8} 690 q4 -18 10 -28`} stroke="#5d7a37" strokeWidth="3" fill="none" strokeLinecap="round" />
        ))}
        {([[1330, 640, 1], [1420, 652, 1.15], [1500, 636, 0.9]] as const).map(([x, y, k]) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>
            <path d="M0 0 q8 -70 -4 -130" stroke="#6b4a2c" strokeWidth="9" fill="none" strokeLinecap="round" />
            <path d="M-4 -130 q-54 -12 -84 18 M-4 -130 q50 -20 84 10 M-4 -130 q-28 -40 -70 -36 M-4 -130 q32 -40 70 -30 M-4 -130 q0 -30 6 -52" stroke="#3f6a32" strokeWidth="12" fill="none" strokeLinecap="round" />
          </g>
        ))}
        {Array.from({ length: 5 }, (_, row) =>
          Array.from({ length: 9 - row }, (_, i) => (
            <rect key={`${row}-${i}`} x={1000 + i * 46 + row * 23} y={850 - row * 17} width="42" height="15" rx="2" fill={row % 2 ? "#9a5634" : "#a8623c"} stroke="#7c4224" strokeWidth="1.2" />
          )),
        )}
        <ellipse cx="1180" cy="872" rx="260" ry="12" fill="#6b4226" opacity=".25" />
      </svg>
    </div>
  );
}

/** The sea opened: two walls of water, a dry path lit at the far end, the people walking together toward the light. */
function MarArt() {
  return (
    <div className="travessia__frame">
      <DesertReal seed={11} />
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className="travessia__over">
        <defs>
          <linearGradient id="mr-l" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#0b2f4a" />
            <stop offset=".7" stopColor="#1d6a94" />
            <stop offset="1" stopColor="#8fd0e8" />
          </linearGradient>
          <linearGradient id="mr-r" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0" stopColor="#0b2f4a" />
            <stop offset=".7" stopColor="#1d6a94" />
            <stop offset="1" stopColor="#8fd0e8" />
          </linearGradient>
          <linearGradient id="mr-floor" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#b88a55" />
            <stop offset="1" stopColor="#f3d7a4" />
          </linearGradient>
          <radialGradient id="mr-glow" cx="800" cy="520" r="300" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fff3cc" stopOpacity=".9" />
            <stop offset="1" stopColor="#fff3cc" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1600" height="900" fill="url(#mr-glow)" />
        <path className="travessia__wave travessia__wave--l" d="M-20 330 Q300 280 560 340 Q690 380 744 520 L760 900 L-20 900 Z" fill="url(#mr-l)" />
        <path className="travessia__wave travessia__wave--r" d="M1620 330 Q1300 280 1040 340 Q910 380 856 520 L840 900 L1620 900 Z" fill="url(#mr-r)" />
        <path className="travessia__wave travessia__wave--l" d="M-20 330 Q300 280 560 340 Q690 380 744 520" stroke="#e8f8ff" strokeWidth="9" fill="none" strokeLinecap="round" opacity=".85" />
        <path className="travessia__wave travessia__wave--r" d="M1620 330 Q1300 280 1040 340 Q910 380 856 520" stroke="#e8f8ff" strokeWidth="9" fill="none" strokeLinecap="round" opacity=".85" />
        {Array.from({ length: 9 }, (_, i) => (
          <g key={i}>
            <path className="travessia__wave travessia__wave--l" d={`M${30 + i * 64} ${380 + i * 52} q60 -16 120 0`} stroke="#a6dcf0" strokeOpacity=".3" strokeWidth="5" fill="none" />
            <path className="travessia__wave travessia__wave--r" d={`M${1450 - i * 64} ${380 + i * 52} q60 -16 120 0`} stroke="#a6dcf0" strokeOpacity=".3" strokeWidth="5" fill="none" />
          </g>
        ))}
        {/* depth inside the walls: light streaks near the open path, darkness below */}
        {Array.from({ length: 7 }, (_, i) => (
          <g key={i} opacity=".18">
            <path d={`M${700 - i * 26} ${360 + i * 8} L${712 - i * 30} 900`} stroke="#d8f3ff" strokeWidth={6 - i * 0.6} />
            <path d={`M${900 + i * 26} ${360 + i * 8} L${888 + i * 30} 900`} stroke="#d8f3ff" strokeWidth={6 - i * 0.6} />
          </g>
        ))}
        <rect y="760" width="1600" height="140" fill="#06223a" opacity=".35" />
        {Array.from({ length: 22 }, (_, i) => (
          <circle key={i} cx={i < 11 ? 40 + i * 62 : 1560 - (i - 11) * 62} cy={(i < 11 ? 322 - Math.sin(i / 3) * 20 : 322 - Math.sin((i - 11) / 3) * 20) - 8} r={1.5 + (i % 3) * 0.8} fill="#f2fbff" opacity=".45" />
        ))}
        <path d="M744 520 L856 520 L1060 900 L540 900 Z" fill="url(#mr-floor)" />
        {Array.from({ length: 8 }, (_, i) => {
          const y = 545 + i * i * 4.6 + i * 12;
          const k = 0.28 + i * 0.13;
          const x = 800 + [-1, 1, -0.4, 0.8, -1.1, 0.3, 1.2, -0.6][i]! * 40 * k;
          return (
            <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k.toFixed(2)})`}>
              <ellipse cx="-14" cy="9" rx="22" ry="4" fill="#5e3a22" opacity=".3" />
              <path d="M-13 -36 Q0 -42 13 -36 L17 8 Q0 11 -17 8 Z" fill={["#5b3b2a", "#7a4e33", "#4a3a2e", "#6b4a3a"][i % 4]} />
              <path d="M-11 -40 Q0 -62 11 -40 Q0 -36 -11 -40 Z" fill={["#d9c7a6", "#c9a77a", "#e2d3b8", "#b88d63"][i % 4]} />
              <circle cx="0" cy="-45" r="6.5" fill="#8a5a3c" />
              {i % 3 === 0 ? <path d="M17 -34 L23 8" stroke="#4a3220" strokeWidth="2.5" strokeLinecap="round" /> : null}
              {i % 3 === 1 ? <ellipse cx="-12" cy="-30" rx="9" ry="7" fill="#a68456" /> : null}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
