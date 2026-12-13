import { useId, useMemo } from "react";
import { f0, f1, seeded } from "./rng";

/**
 * O deserto da travessia (proposta 10, 13/12/2026; pedido do fundador: "o deserto tem que ser realista"). Inspired by
 * the Sinai: jagged granite ranges in layers that fade into a violet haze (aerial perspective), warm low light from
 * the east, gravel plains with wind ripples, scattered rocks with long shadows, flat-topped acacias in a dry wadi.
 * Procedural and deterministic (RN-170). Decoration only.
 */
const W = 1600;
const H = 900;

/** A jagged ridge: a polyline of peaks with noise at two scales, closed to the bottom. */
function ridge(seed: number, base: number, amp: number, peaks: number, rough: number) {
  const r = seeded(seed);
  const pts: [number, number][] = [];
  const centers = Array.from({ length: peaks }, () => ({ x: r.range(0, W), h: r.range(0.45, 1) * amp, w: r.range(120, 380) }));
  for (let x = -20; x <= W + 20; x += 14) {
    let y = base;
    for (const c of centers) {
      const d = Math.abs(x - c.x) / c.w;
      if (d < 1) y -= c.h * (1 - d) ** 1.35;
    }
    y += r.range(-rough, rough) + Math.sin(x / 23 + seed) * rough * 0.6;
    pts.push([x, y]);
  }
  return pts;
}

const pathOf = (pts: [number, number][]) => `M${pts.map(([x, y]) => `${f0(x)} ${f1(y)}`).join(" L")} L${W + 20} ${H} L-20 ${H} Z`;

/** Sunlit faces: for each segment going up to the right (facing east, where the sun is), a lighter facet. */
function facets(pts: [number, number][], base: number) {
  const out: string[] = [];
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1]!;
    const [x1, y1] = pts[i]!;
    if (y1 > y0 + 2) out.push(`M${f0(x0)} ${f1(y0)} L${f0(x1)} ${f1(y1)} L${f0(x1 + (base - y1) * 0.12)} ${f0(Math.min(base, y1 + 90))} L${f0(x0 + (base - y0) * 0.12)} ${f0(Math.min(base, y0 + 90))} Z`);
  }
  return out.join(" ");
}

export function DesertReal({ seed = 7, mountains = true, frame = "ground" }: { seed?: number; mountains?: boolean; frame?: "ground" | "horizon" }) {
  const id = useId().replace(/:/g, "");
  const scene = useMemo(() => {
    const r = seeded(seed);
    const far = ridge(seed + 1, 480, 150, 11, 4);
    const mid = ridge(seed + 2, 550, 170, 10, 7);
    const near = ridge(seed + 3, 605, 80, 7, 5);
    // Angular granite boulders, in loose clusters, larger near the viewer.
    const clusters = Array.from({ length: 7 }, () => ({ x: r.range(0, W), y: r.range(660, 880) }));
    const rocks = Array.from({ length: 26 }, () => {
      const c = r.pick(clusters);
      const y = Math.min(895, c.y + r.range(-30, 30));
      const k = 0.35 + (y - 600) / 300;
      const size = r.range(8, 30) * k * (r.next() < 0.15 ? 2.2 : 1);
      const x = c.x + r.range(-120, 120);
      const n = 6;
      const pts = Array.from({ length: n }, (_, i) => {
        const a = Math.PI + (i / (n - 1)) * Math.PI;
        const rad = size * r.range(0.75, 1.15);
        return [x + Math.cos(a) * rad * 1.3, y + Math.sin(a) * rad * r.range(0.6, 0.9)] as [number, number];
      });
      return { x, y, size, pts };
    }).sort((a, b) => a.y - b.y);
    const patches = Array.from({ length: 8 }, () => ({ x: r.range(0, W), y: r.range(640, 880), rx: r.range(160, 420), ry: r.range(18, 50), light: r.next() < 0.5 }));
    const acacias = [
      { x: r.range(180, 420), y: 700, s: 0.75 },
      { x: r.range(1150, 1400), y: 730, s: 0.95 },
      { x: r.range(760, 900), y: 646, s: 0.4 },
    ];
    const ripples = Array.from({ length: 26 }, () => ({ x: r.range(-100, W), y: r.range(650, 890), w: r.range(80, 260) }));
    return { far, mid, near, rocks, acacias, ripples, patches };
  }, [seed]);

  return (
    <svg viewBox={frame === "horizon" ? `0 360 ${W} 440` : `0 0 ${W} ${H}`} preserveAspectRatio={frame === "horizon" ? "xMidYMid slice" : "xMidYMax slice"} className="world-art desert-real" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c4a78" />
          <stop offset=".38" stopColor="#7d93b8" />
          <stop offset=".62" stopColor="#e7b98d" />
          <stop offset=".78" stopColor="#f6d6a6" />
        </linearGradient>
        <radialGradient id={`${id}sun`} cx="1220" cy="380" r="520" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff6d8" stopOpacity=".95" />
          <stop offset=".18" stopColor="#ffe2a8" stopOpacity=".6" />
          <stop offset="1" stopColor="#ffd29a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}far`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b59fb4" />
          <stop offset="1" stopColor="#d9bfb6" />
        </linearGradient>
        <linearGradient id={`${id}mid`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9a5d43" />
          <stop offset="1" stopColor="#b87d58" />
        </linearGradient>
        <linearGradient id={`${id}near`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a4630" />
          <stop offset="1" stopColor="#a8714c" />
        </linearGradient>
        <linearGradient id={`${id}plain`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e2b783" />
          <stop offset=".45" stopColor="#d4a26c" />
          <stop offset="1" stopColor="#b98250" />
        </linearGradient>
        <linearGradient id={`${id}haze`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7dcb4" stopOpacity="0" />
          <stop offset=".5" stopColor="#f7dcb4" stopOpacity=".55" />
          <stop offset="1" stopColor="#f7dcb4" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}sky)`} />
      <rect width={W} height={H} fill={`url(#${id}sun)`} />
      <circle cx="1220" cy="380" r="34" fill="#fff8e6" />
      {mountains ? (
        <>
          <path d={pathOf(scene.far)} fill={`url(#${id}far)`} />
          <rect y="400" width={W} height="140" fill={`url(#${id}haze)`} />
          <path d={pathOf(scene.mid)} fill={`url(#${id}mid)`} />
          <path d={facets(scene.mid, 560)} fill="#d9946a" opacity=".22" />
          <rect y="470" width={W} height="120" fill={`url(#${id}haze)`} opacity=".7" />
          <path d={pathOf(scene.near)} fill={`url(#${id}near)`} />
          <path d={facets(scene.near, 620)} fill="#c98458" opacity=".2" />
        </>
      ) : null}
      <path d={`M-20 ${mountains ? 610 : 520} Q400 ${mountains ? 596 : 506} 800 ${mountains ? 612 : 520} T${W + 20} ${mountains ? 604 : 514} L${W + 20} ${H} L-20 ${H} Z`} fill={`url(#${id}plain)`} />
      <rect y={mountains ? 590 : 500} width={W} height="60" fill={`url(#${id}haze)`} />
      {scene.patches.map((p, i) => (
        <ellipse key={i} cx={f0(p.x)} cy={f0(p.y)} rx={f0(p.rx)} ry={f0(p.ry)} fill={p.light ? "#f0cf9e" : "#b88552"} opacity=".22" />
      ))}
      {/* a dry wadi bed crossing the plain */}
      <path d="M-20 780 Q300 720 620 760 T1200 730 T1620 760 L1620 800 Q1300 790 1100 805 T560 815 T-20 830 Z" fill="#e8c697" opacity=".7" />
      {scene.ripples.map((p, i) => (
        <path key={i} d={`M${f0(p.x)} ${f0(p.y)} q${f0(p.w / 2)} -6 ${f0(p.w)} 0`} stroke="#a8743f" strokeOpacity=".22" strokeWidth="2" fill="none" />
      ))}
      {scene.rocks.map((k, i) => {
        const poly = k.pts.map(([x, y]) => `${f0(x)},${f1(y)}`).join(" ");
        const lit = k.pts.slice(2).map(([x, y]) => `${f0(x + (k.x - x) * 0.15)},${f1(y + (k.y - y) * 0.25)}`).join(" ");
        return (
          <g key={i}>
            <ellipse cx={f0(k.x - k.size * 1.4)} cy={f0(k.y + 2)} rx={f0(k.size * 2.2)} ry={f0(k.size * 0.28)} fill="#5e3a22" opacity=".28" />
            <polygon points={poly} fill="#7e4d31" />
            <polygon points={`${lit} ${f0(k.x)},${f0(k.y)}`} fill="#b47a4e" opacity=".85" />
          </g>
        );
      })}
      {scene.acacias.map((a, i) => (
        <g key={i} transform={`translate(${f0(a.x)} ${a.y}) scale(${a.s})`}>
          <ellipse cx="-60" cy="4" rx="110" ry="12" fill="#6b4226" opacity=".25" />
          <path d="M0 0 C-2 -30 4 -52 -4 -78 M-2 -46 C-20 -60 -38 -66 -52 -84 M0 -56 C18 -70 34 -74 46 -90" stroke="#4a3220" strokeWidth="6" fill="none" strokeLinecap="round" />
          <ellipse cx="-4" cy="-86" rx="100" ry="14" fill="#3d5226" />
          <ellipse cx="-40" cy="-98" rx="56" ry="13" fill="#4d6a2e" />
          <ellipse cx="34" cy="-100" rx="62" ry="14" fill="#557433" />
          <ellipse cx="-2" cy="-110" rx="48" ry="11" fill="#678a3d" />
          <ellipse cx="20" cy="-114" rx="30" ry="6" fill="#86a858" opacity=".8" />
        </g>
      ))}
    </svg>
  );
}
