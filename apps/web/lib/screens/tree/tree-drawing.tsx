import type { TreeState } from "@evolum/economy/domain";
import type { CSSProperties } from "react";
import "./tree.css";

/**
 * Drawing of the Árvore in the A2 direction (FJ-20, "papel e luz"): cut-paper layers on a night sky, with lines of
 * light. No text and no digit inside (RF-16 CA7), no withered, dark, locked or empty-slot state (I5, RN-139). Hidden
 * from assistive technology: the list next to it is the equivalent (RF-16). Positions come only from the facts, in a
 * fixed order, never from chance (I3). Free shape, no nodes in columns (I6, RN-140).
 *
 * Movement (RNF-18), only with `alive`: one slow breath of light (opacity and transform) and, once, the growth of the
 * parts in `fresh`. Modo calmo and prefers-reduced-motion stop both (app/globals.css); the final state is the same.
 */

const W = 320;
const MID = W / 2;
const GROUND = 272;
const STARS = "M22 60h0M58 74h0M96 52h0M140 56h0M206 48h0M252 62h0M292 58h0M276 96h0M34 118h0M118 92h0M232 128h0M300 150h0";

type Point = readonly [number, number];

/** Point at `t` of a quadratic curve. */
const at = ([a, b, c]: readonly [Point, Point, Point], t: number): Point => {
  const u = 1 - t;
  return [u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]];
};
const curve = ([a, b, c]: readonly [Point, Point, Point]) => `M${a[0]} ${a[1]}Q${b[0]} ${b[1]} ${c[0]} ${c[1]}`;

/** Keys of every drawn part, to know which ones grew since the last view in this session (kept in memory only). */
export const treeParts = (tree: TreeState): string[] => [
  ...tree.roots.map((code) => `r:${code}`),
  ...tree.branches.flatMap((branch) => [`b:${branch.axis}`, ...branch.leaves.map((code) => `l:${code}`)]),
  ...(tree.garden ?? []).map((id) => `g:${id}`),
];

export interface TreeDrawingProps {
  readonly tree: TreeState;
  /** The Mapa supplies the sky and terrain behind the drawing. */
  readonly landscape?: boolean;
  /** The Árvore's own screen: breath of light on, and growth of `fresh` parts once. The Mapa draws it still. */
  readonly alive?: boolean;
  readonly fresh?: ReadonlySet<string> | undefined;
}

export function TreeDrawing({ tree, landscape = false, alive = false, fresh }: TreeDrawingProps) {
  const grow = (key: string, origin: string, delay: number, base = ""): { className?: string; style?: CSSProperties } =>
    alive && fresh?.has(key) ? { className: `${base} tree-grow`, style: { transformOrigin: origin, animationDelay: `${delay}ms` } } : base ? { className: base } : {};
  const n = tree.branches.length;
  // The trunk gets taller with each Galho; it never gets shorter (RN-17).
  const top = 200 - Math.min(n, 6) * 18;
  const w = 6 + Math.min(n, 6) * 1.4;
  return (
    <svg viewBox={landscape ? `0 ${Math.min(top - 48, 124)} ${W} ${378 - Math.min(top - 48, 124)}` : `0 40 ${W} 340`} className={`tree ${landscape ? "tree-landscape" : "mx-auto w-full max-w-sm rounded-2xl"}`} aria-hidden="true" focusable="false" data-testid="tree-drawing">
      <defs>
        <radialGradient id="tree-halo">
          <stop offset="0" className="tree-halo-in" />
          <stop offset="1" className="tree-halo-out" />
        </radialGradient>
      </defs>
      {landscape ? (
        <>
          <circle cx="160" cy={top + 18} r="94" fill="url(#tree-halo)" opacity=".46" />
          <path d="M12 303c42-13 53-42 102-43 43-1 56 13 98 13 34 0 61-16 96 24-45 4-63 37-117 47-60 11-113-5-179-41Z" fill="#10242b" />
          <path d="M12 296c42-13 53-42 102-43 43-1 56 13 98 13 34 0 61-16 96 24-45 4-63 37-117 47-60 11-113-5-179-41Z" fill="#99b7a2" />
          <path d="M12 294c42-13 53-42 102-43 43-1 56 13 98 13 34 0 61-16 96 24-45 4-64 23-117 27-55 4-111 0-179-21Z" fill="#dce8cc" />
          <path d="M31 292c50-16 62-32 104-30m45 51c57-2 69-20 112-25M50 305c27 11 52 16 80 19" fill="none" stroke="#f6f0dc" strokeWidth="1.4" opacity=".7" />
          <path d="M153 320c0 12 12 18 9 28m2-28c0 10 11 17 9 28" fill="none" stroke="#9de1dc" strokeWidth="3" strokeLinecap="round" opacity=".65" />
        </>
      ) : (
        <>
          <rect y="40" width={W} height="340" className="tree-sky" />
          <path d={STARS} className="tree-stars" />
          <path d="M0 214L44 186L86 204L136 172L184 200L232 168L280 194L320 182V380H0Z" className="tree-far" />
          <circle cx={MID} cy={top + 40} r="118" fill="url(#tree-halo)" className={alive ? "tree-halo tree-breath" : "tree-halo"} />
          <path d={`M0 ${GROUND + 6}C90 ${GROUND - 14} 200 ${GROUND + 18} 320 ${GROUND - 2}V380H0Z`} className="tree-shade" />
          <path d={`M0 ${GROUND}C90 ${GROUND - 20} 200 ${GROUND + 12} 320 ${GROUND - 8}V380H0Z`} className="tree-paper" />
        </>
      )}
      {/* Água (RN-13): always there, from the first day. */}
      <g data-part="water">
        <ellipse cx={MID} cy="352" rx="96" ry="14" className="tree-water" />
        <path d="M92 352h40M150 356h44M206 350h26" className="tree-wave" />
      </g>
      {/* Raízes (RN-12): one per mission done or tried. */}
      {tree.roots.map((code, i) => {
        const side = i % 2 ? -1 : 1;
        const step = (i >> 1) % 6;
        const spread = 26 + step * 22;
        const depth = 22 + ((step * 5) % 6) * 7 + Math.floor(i / 12) * 5;
        const d = `M${MID} ${GROUND - 4}Q${MID + side * spread * 0.4} ${GROUND + depth * 0.7} ${MID + side * spread} ${GROUND + depth}`;
        return (
          <g key={code} data-part="root" {...grow(`r:${code}`, "50% 0", 0)}>
            <path d={d} className="tree-bark-line" strokeWidth="4" />
            <path d={d} className="tree-light" />
          </g>
        );
      })}
      {/* Tronco: thicker with each Galho, never thinner. */}
      <path d={`M${MID - w} ${GROUND + 2}Q${MID - 3} ${GROUND - 50} ${MID - 2} ${top}h4Q${MID + 3} ${GROUND - 50} ${MID + w} ${GROUND + 2}Z`} className="tree-bark" />
      <path d={`M${MID} ${GROUND - 6}V${top + 4}`} className="tree-light" />
      {n === 0 ? (
        <g>
          <path d={`M${MID} ${top + 10}q-26-3-34-22 23-2 34 22Zm0-1q5-22 31-27-2 22-31 27Z`} className="tree-leaf" />
          <circle cx={MID} cy={top - 4} r="4" className="tree-bud" />
        </g>
      ) : null}
      {/* Galhos (RN-14) with their Folhas (RN-15). No place is drawn for a leaf that does not exist (RF-16 CA5). */}
      {tree.branches.map((branch, i) => {
        const side = i % 2 ? 1 : -1;
        const y = GROUND - 66 - ((i * (GROUND - 80 - top)) / Math.max(n, 2)) * 1.1;
        const reach = Math.min(100, 56 + n * 10) - (i % 3) * 12;
        const c: [Point, Point, Point] = [
          [MID, y],
          [MID + side * reach * 0.45, y - 4 + (i % 3) * 4],
          [MID + side * reach, y - 30 - (i % 2) * 14],
        ];
        return (
          <g key={branch.axis} data-part="branch" {...grow(`b:${branch.axis}`, side < 0 ? "100% 100%" : "0 100%", 300)}>
            <path d={curve(c)} className="tree-bark-line" strokeWidth="6" />
            <path d={curve(c)} className="tree-light" />
            {branch.leaves.map((code, j) => {
              const [x, ly] = at(c, Math.max(1 - (j % 6) * 0.15, 0.3));
              const up = j % 2 ? 1 : -1;
              const lift = 9 + Math.floor(j / 6) * 9;
              return (
                <g key={code} data-part="leaf" {...grow(`l:${code}`, "50% 50%", 700)}>
                  <path
                    d="M0 0C6-10 20-10 26 0C20 10 6 10 0 0Z"
                    transform={`translate(${x.toFixed(1)} ${(ly + up * lift).toFixed(1)}) rotate(${side < 0 ? 200 - up * 20 : -20 + up * 20})`}
                    className="tree-leaf"
                  />
                  <circle cx={x.toFixed(1)} cy={(ly + up * lift).toFixed(1)} r="2" className="tree-sun" />
                </g>
              );
            })}
          </g>
        );
      })}
      {/* Jardim (RN-16): a corner of rest beside the tree for adults, with no goal; not drawn for a minor (RN-130). */}
      {tree.garden !== null ? (
        <g data-part="garden">
          <ellipse cx="262" cy={GROUND + 14} rx="40" ry="10" className="tree-shade" />
          <ellipse cx="262" cy={GROUND + 9} rx="40" ry="10" className="tree-ledge" />
          <path d={`M262 ${GROUND + 6}v-14M262 ${GROUND - 2}c-6-2-8-6-8-10M262 ${GROUND - 4}c6-2 8-6 8-9`} className="tree-sprout" />
          {tree.garden.map((id, i) => (
            <circle key={id} cx={236 + (i % 6) * 10.5} cy={GROUND + 4 - Math.floor(i / 6) * 9 - (i % 2) * 4} r="3.5" {...grow(`g:${id}`, "50% 50%", 900, "tree-flower")} />
          ))}
        </g>
      ) : null}
    </svg>
  );
}
