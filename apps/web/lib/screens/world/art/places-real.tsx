import { useMemo } from "react";
import { f0, seeded } from "./rng";

/** A market stall of the feira: canvas awning, crates of fruit, small price tags. Decoration only. */
export function StallReal({ awning = "#3d5a80", seed = 1 }: { awning?: string; seed?: number }) {
  const fruit = useMemo(() => {
    const r = seeded(seed);
    const cols = [["#d9603a", "#f08a5c"], ["#e8b23a", "#ffd27a"], ["#6aa046", "#9ccf6e"], ["#b84a3a", "#e66a5a"], ["#e08a2a", "#f6b35a"]] as const;
    return Array.from({ length: 5 }, (_, c) =>
      Array.from({ length: 6 }, (_, k) => ({ x: 29 + c * 40 + (k % 3) * 12 + r.range(-1, 1), y: 100 - Math.floor(k / 3) * 8 + r.range(-1, 1), c: cols[(c + seed) % 5]! })),
    ).flat();
  }, [seed]);
  return (
    <svg viewBox="0 0 230 200" className="world-art" aria-hidden="true" focusable="false">
      <ellipse cx="115" cy="196" rx="110" ry="8" fill="#000" opacity=".18" />
      <rect x="15" y="40" width="6" height="155" fill="#6b4a2b" />
      <rect x="209" y="40" width="6" height="155" fill="#6b4a2b" />
      <path d="M6 44Q115 14 224 44V62H6Z" fill={awning} />
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d={`M${(6 + i * 21.8).toFixed(1)} 62q10.9 14 21.8 0Z`} fill={i % 2 ? awning : "#f3efe6"} />
      ))}
      <path d="M6 44Q115 14 224 44" stroke="#fff" strokeOpacity=".25" strokeWidth="3" fill="none" />
      <rect x="10" y="120" width="210" height="14" rx="2" fill="#a07a50" />
      <rect x="18" y="134" width="194" height="58" fill="#8a6446" />
      <path d="M18 150h194M18 168h194" stroke="#6b4a2b" strokeWidth="2" />
      {Array.from({ length: 5 }, (_, c) => (
        <rect key={c} x={22 + c * 40} y="104" width="40" height="18" fill="#a77d52" />
      ))}
      {fruit.map((p, i) => (
        <g key={i}>
          <circle cx={f0(p.x)} cy={f0(p.y)} r="6.4" fill={p.c[0]} />
          <circle cx={f0(p.x - 2)} cy={f0(p.y - 2)} r="2.4" fill={p.c[1]} opacity=".9" />
        </g>
      ))}
      <rect x="74" y="118" width="20" height="12" rx="2" fill="#fffdf6" stroke="#6b4a2b" strokeWidth=".8" />
      <rect x="154" y="118" width="20" height="12" rx="2" fill="#fffdf6" stroke="#6b4a2b" strokeWidth=".8" />
    </svg>
  );
}

/** The stone arch at the door of a Região; its inside lights up when the traveler arrives. */
export function ArchReal({ lit = false }: { lit?: boolean }) {
  const rays = Array.from({ length: 8 }, (_, i) => ((i + 1) * Math.PI) / 9);
  return (
    <svg viewBox="0 0 260 330" className="world-art world-arch" data-lit={lit || undefined} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="arch-light" cx=".5" cy=".7" r=".7">
          <stop offset="0" stopColor="#fff6d6" />
          <stop offset=".55" stopColor="#ffd27a" />
          <stop offset="1" stopColor="#ffb547" />
        </radialGradient>
      </defs>
      <path className="world-arch__light" d="M38 330V134A92 92 0 0 1 222 134V330Z" fill="url(#arch-light)" />
      <path d="M10 330V130A120 120 0 0 1 250 130V330H222V134A92 92 0 0 0 38 134V330Z" fill="#8a7a64" />
      <path d="M10 330V130A120 120 0 0 1 250 130V330H236V132A106 106 0 0 0 24 132V330Z" fill="#a8977c" />
      {rays.map((a, i) => (
        <path key={i} d={`M${f0(130 + 120 * Math.cos(a))} ${f0(130 - 120 * Math.sin(a))}L${f0(130 + 92 * Math.cos(a))} ${f0(134 - 92 * Math.sin(a))}`} stroke="#7a6a54" strokeWidth="2" />
      ))}
      <rect x="0" y="300" width="48" height="30" fill="#7a6a54" />
      <rect x="212" y="300" width="48" height="30" fill="#7a6a54" />
    </svg>
  );
}
