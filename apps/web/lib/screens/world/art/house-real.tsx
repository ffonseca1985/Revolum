import { useId } from "react";
import { f0, seeded } from "./rng";

/**
 * A town house in the colonial style, seen in three quarters (o mundo mais real, 12/12/2026): two faces with light
 * from the left, clay tiles, white frames, shutters, some windows lit. Original art; colors outside the band reserved
 * for help (RN-138: the clay is desaturated).
 */
const WALLS = [["#f3ede1", "#d9cfbd"], ["#efe3c8", "#d4c3a2"], ["#e3ebe6", "#c5d2cb"], ["#eee6ea", "#d3c6cd"], ["#f1e7d6", "#d8c8ad"]] as const;
const TRIM = ["#2f5d7c", "#3d6b4f", "#6b4f7a", "#7a5a3a", "#3a5a6b"] as const;
const ROOF = ["#a9806c", "#8c6553", "#6f4f42"] as const;
export const HOUSE_SHAPES = [
  [150, 110, 70, 2],
  [110, 150, 60, 3],
  [180, 90, 80, 2],
] as const;

export function houseBox(shape: number, scale: number) {
  const [w, h, d] = HOUSE_SHAPES[shape % 3]!;
  const rh = h * scale * 0.42;
  return { width: (w + d) * scale, height: h * scale + rh + d * scale * 0.5 + 20 };
}

export function HouseReal({ shape = 0, tone = 0, seed = 1, scale = 1 }: { shape?: number; tone?: number; seed?: number; scale?: number }) {
  const id = useId().replace(/:/g, "");
  const r = seeded(seed);
  const [bw, bh, bd, storeys] = HOUSE_SHAPES[shape % 3]!;
  const w = bw * scale, h = bh * scale, d = bd * scale;
  const [wall, wallS] = WALLS[tone % 5]!;
  const trim = TRIM[(tone + seed) % 5]!;
  const rh = h * 0.42, sk = d * 0.5;
  const W = w + d, H = h + rh + sk + 20;
  const oy = rh + sk;
  const cols = w >= 140 * scale ? 3 : 2;
  const fh = (h - 14 * scale) / storeys;
  const win = 22 * scale;
  const parts = [];
  for (let row = 0; row < storeys; row++) {
    for (let c = 0; c < cols; c++) {
      const wx = ((c + 0.5) * w) / cols - win / 2;
      const wy = oy + row * fh + fh * 0.2;
      if (row === storeys - 1 && c === Math.floor(cols / 2)) {
        const dh = fh * 0.78, dw = 26 * scale;
        parts.push(
          <g key={`d${row}${c}`}>
            <path d={`M${f0(wx - 2 * scale)} ${f0(oy + h - 10 * scale)} v-${f0(dh - 12 * scale)} a${f0(dw / 2)} ${f0(dw / 2)} 0 0 1 ${f0(dw)} 0 v${f0(dh - 12 * scale)}Z`} fill={trim} />
            <circle cx={wx + 17 * scale} cy={oy + h - 10 * scale - dh * 0.45} r={1.6 * scale} fill="#e8d9a8" />
          </g>,
        );
      } else {
        const wh = fh * 0.52;
        const lit = r.next() < 0.35;
        parts.push(
          <g key={`w${row}${c}`}>
            <rect x={wx - 3 * scale} y={wy - 3 * scale} width={win + 6 * scale} height={wh + 6 * scale} fill="#fff" opacity={0.9} />
            <rect x={wx} y={wy} width={win} height={wh} fill={lit ? "#ffe7a8" : "#8fb3c9"} />
            <path d={`M${f0(wx + win / 2)} ${f0(wy)}v${f0(wh)}M${f0(wx)} ${f0(wy + wh / 2)}h${f0(win)}`} stroke="#fff" strokeWidth={1.6 * scale} />
            <rect x={wx - 9 * scale} y={wy - 2 * scale} width={6 * scale} height={wh + 4 * scale} fill={trim} />
            <rect x={wx + win + 3 * scale} y={wy - 2 * scale} width={6 * scale} height={wh + 4 * scale} fill={trim} />
          </g>,
        );
      }
    }
  }
  return (
    <svg width={f0(W)} height={f0(H)} viewBox={`0 0 ${f0(W)} ${f0(H)}`} className="world-art" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={wall} />
          <stop offset="1" stopColor={wallS} />
        </linearGradient>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={wallS} />
          <stop offset="1" stopColor="#b9ab92" />
        </linearGradient>
        <pattern id={`${id}t`} width="10" height="7" patternUnits="userSpaceOnUse">
          <rect width="10" height="7" fill={ROOF[0]} />
          <path d="M0 6.5h10" stroke={ROOF[2]} strokeWidth="1.2" opacity=".55" />
          <path d="M5 0v7" stroke={ROOF[1]} strokeWidth=".8" opacity=".4" />
        </pattern>
      </defs>
      <path d={`M-6 ${f0(oy + h + 4)} L${f0(w + d * 0.9)} ${f0(oy + h - sk + 4)} L${f0(w + d + 30)} ${f0(oy + h - sk + 14)} L20 ${f0(oy + h + 16)}Z`} fill="#000" opacity=".16" />
      <path d={`M${f0(w)} ${f0(oy)} L${f0(w + d)} ${f0(oy - sk)} L${f0(w + d)} ${f0(oy + h - sk)} L${f0(w)} ${f0(oy + h)}Z`} fill={`url(#${id}s)`} />
      <rect x="0" y={oy} width={w} height={h} fill={`url(#${id}f)`} />
      <rect x="0" y={oy + h - 10 * scale} width={w} height={10 * scale} fill={wallS} />
      <rect x={-3} y={oy - 4} width={w + 6} height={6} fill="#fff" opacity=".85" />
      <path d={`M-8 ${f0(oy - 2)} L${f0(w + 8)} ${f0(oy - 2)} L${f0(w + d * 0.5 + 8)} ${f0(oy - rh - sk * 0.5)} L${f0(d * 0.5 - 8)} ${f0(oy - rh - sk * 0.5)}Z`} fill={`url(#${id}t)`} />
      <path d={`M${f0(w + 8)} ${f0(oy - 2)} L${f0(w + d)} ${f0(oy - sk - 2)} L${f0(w + d * 0.5 + 8)} ${f0(oy - rh - sk * 0.5)}Z`} fill={wallS} />
      <path d={`M${f0(w + 8)} ${f0(oy - 2)} L${f0(w + d + 6)} ${f0(oy - sk - 2)} L${f0(w + d * 0.5 + 12)} ${f0(oy - rh - sk * 0.5 - 2)}`} stroke={ROOF[2]} strokeWidth="4" fill="none" strokeLinejoin="round" />
      <path d={`M-8 ${f0(oy - 2)} L${f0(w + 8)} ${f0(oy - 2)}`} stroke={ROOF[2]} strokeWidth="4" />
      <rect x={w * 0.72} y={oy - rh - sk * 0.3} width={12 * scale} height={rh * 0.7} fill="#c9b9a0" />
      {parts}
      <path d={`M${f0(w + d * 0.35)} ${f0(oy + 18 * scale - sk * 0.35)} l${f0(14 * scale)} -${f0(7 * scale)} v${f0(22 * scale)} l-${f0(14 * scale)} ${f0(7 * scale)}Z`} fill="#7d9fb4" opacity=".85" />
    </svg>
  );
}
