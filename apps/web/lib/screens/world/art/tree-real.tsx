import type { TreeState } from "@evolum/economy/domain";
import { useId, useMemo } from "react";
import { LIMB_TARGETS, SefirotLayer } from "./sefirot";
import { f0, f1, seeded } from "./rng";

/**
 * The Árvore at the center of Casa, imposing (12/12/2026): a tapered trunk, real branching (each limb splits two or
 * three times), foliage only around the branch tips so the branches show through, light from the upper left. Drawn
 * once from a fixed seed (I3, RN-170): the same tree for everybody; what grows is told by the Árvore screen.
 */
export const TREE_W = 520;
export const TREE_H = 560;
const CX = 260;
const BASE = 548;

interface Seg { x: number; y: number; mx: number; my: number; x2: number; y2: number; w: number; axis?: string | undefined }

/**
 * What the tree shows of the person (RN-12 to RN-15, I5): one limb per Galho (axis), longer and more branched with the
 * competencies practiced there, fuller with its Folhas, and visible roots with the Missões done or tried. It only ever
 * grows: every input is a count that never goes down. Each limb has its own seed (the axis name), so a new Galho never
 * moves the old ones (I3). The Jardim is not drawn on the tree (RN-16).
 */
export interface TreeGrowth {
  readonly axes: readonly { readonly axis: string; readonly practiced: number; readonly leaves: number }[];
  readonly roots: number;
}

/** The counts the drawing needs, from the projection (never from anything else, I38). */
export function treeGrowth(tree: TreeState): TreeGrowth {
  return { axes: tree.branches.map((b) => ({ axis: b.axis, practiced: b.practiced.length, leaves: b.leaves.length })), roots: tree.roots.length };
}

const hash = (text: string) => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
};

function build(seed: number, growth?: TreeGrowth | undefined) {
  const r = seeded(seed);
  const segs: Seg[] = [];
  const tips: [number, number, number][] = [];
  const grow = (rand: ReturnType<typeof seeded>, x: number, y: number, ang: number, len: number, w: number, depth: number, axis?: string, fullness = 3) => {
    const x2 = x + len * Math.cos(ang), y2 = y - len * Math.sin(ang);
    const bend = rand.range(-0.25, 0.25) * 3;
    segs.push({ x, y, mx: (x + x2) / 2 + len * 0.15 * Math.cos(ang + 1.57) * bend, my: (y + y2) / 2 - len * 0.15 * Math.sin(ang + 1.57) * bend, x2, y2, w, axis });
    if (depth === 0 || len < 14) {
      tips.push([x2, y2, fullness]);
      return;
    }
    const n = depth < 4 ? 2 : rand.pick([2, 2, 3]);
    const spread = rand.range(0.45, 0.75);
    for (let i = 0; i < n; i++) {
      const a = Math.max(0.15, Math.min(2.99, ang + spread * (i - (n - 1) / 2) * 1.1 + rand.range(-0.15, 0.15)));
      grow(rand, x2, y2, a, len * rand.range(0.68, 0.8), w * 0.68, depth - 1, axis, fullness);
    }
  };
  let top: [number, number] = [CX + 6, BASE - 190];
  let trunk = 1;
  let rootCount = 4;
  if (!growth) {
    grow(r, top[0], top[1], 1.95, 105, 28, 6);
    grow(r, top[0], top[1], 1.15, 110, 28, 6);
    grow(r, CX - 2, BASE - 130, 2.55, 90, 20, 5);
    grow(r, CX + 2, BASE - 150, 0.6, 88, 20, 5);
    grow(r, top[0], top[1], 1.6, 95, 22, 5);
  } else {
    const work = growth.axes.reduce((n, a) => n + a.practiced + 2 * a.leaves, 0) + growth.roots;
    // Never a twig: from the first day the young tree already reaches toward the lights (RN-13, F-03a).
    const m = 0.45 + 0.55 * Math.min(1, work / 30);
    trunk = 0.6 + 0.4 * m;
    top = [CX + 6, BASE - (110 + 80 * m)];
    rootCount = Math.min(6, 2 + growth.roots);
    // The leader: water is there from the first day (RN-13), so the tree is never bare.
    grow(seeded(seed), top[0], top[1], 1.6, 55 + 45 * m, 12 + 10 * m, 2 + Math.round(3 * m), undefined, 1 + Math.round(2 * m));
    growth.axes.forEach((a, i) => {
      const rand = seeded(hash(a.axis));
      const p = Math.min(1, a.practiced / 6);
      const ox = top[0], oy = top[1] + 10;
      const [tx, ty] = LIMB_TARGETS[i % LIMB_TARGETS.length]!;
      const lift = Math.floor(i / LIMB_TARGETS.length) * 0.18;
      const ang = Math.atan2(oy - ty, tx - ox) + (tx > ox ? lift : -lift);
      const dist = Math.hypot(tx - ox, ty - oy);
      grow(rand, ox, oy, ang, Math.max(40, dist * (0.38 + 0.2 * p)), 12 + 12 * p, Math.min(5, 1 + a.practiced), a.axis, 1 + Math.min(3, a.leaves));
    });
  }
  const blobs: [number, number, number][] = [];
  for (const s of segs) if (s.w < 14 && s.w > 6 && r.next() < 0.7) blobs.push([s.my, s.mx, r.range(24, 36)]);
  for (const [x, y, full] of tips) {
    for (let i = 0; i < full; i++) {
      const a = r.range(0, 6.283), d = r.range(0, 22);
      blobs.push([y + d * Math.sin(a), x + d * Math.cos(a), r.range(20, 34)]);
    }
  }
  blobs.sort((a, b) => a[0] - b[0]);
  const specks = Array.from({ length: Math.min(240, tips.length * 18) }, () => {
    const [x, y] = r.pick(tips);
    const a = r.range(0, 6.283), d = Math.sqrt(r.next()) * 46;
    return { x: x + d * Math.cos(a), y: y + d * Math.sin(a), rx: r.range(2.6, 5.4), ry: r.range(1.6, 3), rot: Math.floor(r.range(0, 180)), c: r.pick(["#b8e094", "#5aa462", "#2f6f44", "#86c574", "#d2ecac"]) };
  });
  const fruits = growth ? [] : tips.filter((_, i) => i % 9 === 3).slice(0, 7);
  return { segs: segs.sort((a, b) => b.w - a.w), back: blobs.filter((_, i) => i % 2 === 0), front: blobs.filter((_, i) => i % 2 === 1), specks, fruits, top, trunk, rootCount };
}

export function TreeReal({ seed = 11, growth, fresh, sefirot = "marks" }: { seed?: number; growth?: TreeGrowth | undefined; fresh?: ReadonlySet<string> | undefined; sefirot?: "marks" | "named" }) {
  const id = useId().replace(/:/g, "");
  const t = useMemo(() => build(seed, growth), [seed, growth]);
  const k = t.trunk;
  const [tx, ty] = t.top;
  const foliage = (list: [number, number, number][], key: string) =>
    list.map(([y, x, rad], i) => (
      <g key={`${key}${i}`}>
        <circle cx={f0(x + 4)} cy={f0(y + 8)} r={f0(rad)} fill="#123a25" opacity=".33" />
        <circle cx={f0(x)} cy={f0(y)} r={f0(rad)} fill={`url(#${id}g)`} />
        <circle cx={f0(x - rad * 0.3)} cy={f0(y - rad * 0.32)} r={f0(rad * 0.42)} fill="#e6f7c2" opacity=".11" />
      </g>
    ));
  return (
    <svg viewBox={`0 0 ${TREE_W} ${TREE_H}`} className="world-art world-tree" aria-hidden="true" focusable="false" data-testid={growth ? "tree-drawing" : undefined}>
      <defs>
        <radialGradient id={`${id}g`} gradientUnits="userSpaceOnUse" cx="190" cy="40" r="380">
          <stop offset="0" stopColor="#b5dc8d" />
          <stop offset=".42" stopColor="#5ea65c" />
          <stop offset=".78" stopColor="#2d6e43" />
          <stop offset="1" stopColor="#173f2a" />
        </radialGradient>
        <radialGradient id={`${id}h`}>
          <stop offset="0" stopColor="#ffefc0" stopOpacity=".35" />
          <stop offset="1" stopColor="#ffefc0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={CX} cy="210" r="300" fill={`url(#${id}h)`} />
      <ellipse cx={CX} cy={BASE} rx="230" ry="20" fill="#1f3a28" opacity=".3" />
      {/* Água (RN-13): there from the first day, a quiet pool at the foot of the tree. */}
      <ellipse data-part="water" cx={CX} cy={BASE + 4} rx="120" ry="8" fill="#8fd0f0" opacity=".45" />
      {([[-1, 110], [1, 115], [-1, 70], [1, 75], [-1, 140], [1, 135]] as const).slice(0, t.rootCount).map(([dx, ln], i) => (
        <path key={`${dx}${ln}`} d={`M${CX + dx * 14} ${BASE - 6} C${CX + dx * 30} ${BASE - 8} ${f0(CX + dx * ln * 0.6 * k)} ${BASE - 4} ${f0(CX + dx * ln * k)} ${BASE + 3}`} stroke="#5c412c" strokeWidth={ln > 80 ? 14 * k : 9 * k} strokeLinecap="round" fill="none" data-part={growth && i >= 2 ? "root" : undefined} />
      ))}
      <g style={{ filter: "brightness(.82)" }}>{foliage(t.back, "b")}</g>
      <path d={`M${f0(CX - 46 * k)} ${BASE} C${f0(CX - 30 * k)} ${BASE - 14} ${f0(CX - 30 * k)} ${BASE - 60} ${f0(CX - 28 * k)} ${BASE - 110 * k} C${f0(CX - 26 * k)} ${f0(BASE - 150 * k)} ${f0(tx - 24 * k)} ${f0(ty + 30)} ${f0(tx - 18 * k)} ${f0(ty - 4)} L${f0(tx + 18 * k)} ${f0(ty - 4)} C${f0(tx + 22 * k)} ${f0(ty + 30)} ${f0(CX + 28 * k)} ${f0(BASE - 150 * k)} ${f0(CX + 28 * k)} ${f0(BASE - 110 * k)} C${f0(CX + 30 * k)} ${BASE - 60} ${f0(CX + 32 * k)} ${BASE - 14} ${f0(CX + 50 * k)} ${BASE} Z`} fill="#5c412c" />
      <path d={`M${f0(CX - 18 * k)} ${BASE - 4} C${f0(CX - 20 * k)} ${BASE - 80} ${f0(CX - 16 * k)} ${f0(BASE - 150 * k)} ${f0(tx - 8 * k)} ${f0(ty + 6)}`} stroke="#9a7656" strokeWidth={f1(10 * k)} opacity=".45" fill="none" strokeLinecap="round" />
      {t.segs.map((s, i) => (
        <path key={`s${i}`} d={`M${f0(s.x)} ${f0(s.y)} Q${f0(s.mx)} ${f0(s.my)} ${f0(s.x2)} ${f0(s.y2)}`} stroke="#5c412c" strokeWidth={f1(s.w)} strokeLinecap="round" fill="none" pathLength={1} className={s.axis && fresh?.has(`b:${s.axis}`) ? "world-tree__grow" : undefined} />
      ))}
      {t.segs.map((s, i) => (
        <path key={`h${i}`} d={`M${f0(s.x - s.w * 0.18)} ${f0(s.y)} Q${f0(s.mx - s.w * 0.18)} ${f0(s.my)} ${f0(s.x2 - s.w * 0.15)} ${f0(s.y2)}`} stroke="#9a7656" strokeWidth={f1(s.w * 0.32)} strokeLinecap="round" fill="none" opacity=".55" />
      ))}
      {foliage(t.front, "f")}
      {t.specks.map((k, i) => (
        <ellipse key={`k${i}`} cx={f0(k.x)} cy={f0(k.y)} rx={f1(k.rx)} ry={f1(k.ry)} transform={`rotate(${k.rot} ${f0(k.x)} ${f0(k.y)})`} fill={k.c} opacity=".8" />
      ))}
      {t.fruits.map(([x, y], i) => (
        <g key={`r${i}`}>
          <circle cx={f0(x)} cy={f0(y + 6)} r="11" fill="#ffcf6b" opacity=".22" />
          <circle cx={f0(x)} cy={f0(y + 6)} r="4.5" fill="#ffcf6b" />
        </g>
      ))}
      <SefirotLayer named={sefirot === "named"} id={id} />
    </svg>
  );
}
