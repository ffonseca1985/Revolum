import { useId, useMemo } from "react";
import { f0, seeded } from "./rng";
import { useSkyTime } from "../sky-time";

/**
 * The sky of the world (12/12/2026): deep blue above, warm haze at the horizon, the sun with a slow halo, big cumulus
 * clouds with shade below, distant mountains. Movement is CSS only; Modo calmo and reduced motion stop it (tokens.css).
 */
function Cumulus({ width, seed }: { width: number; seed: number }) {
  const id = useId().replace(/:/g, "");
  const puffs = useMemo(() => {
    const r = seeded(seed);
    const h = width * 0.5, base = h * 0.85;
    return Array.from({ length: 16 }, () => {
      const x = r.range(width * 0.12, width * 0.88), t = 1 - Math.abs(x - width / 2) / (width / 2);
      const rad = r.range(0.12, 0.2) * width * (0.6 + 0.6 * t);
      return { x, y: base - rad * r.range(0.6, 1.2) * (0.6 + t), rad };
    }).sort((a, b) => b.y - a.y);
  }, [width, seed]);
  const h = width * 0.5;
  return (
    <svg width={width} height={f0(h)} viewBox={`0 0 ${width} ${f0(h)}`} className="world-cloud" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".45" stopColor="#f4f7fb" />
          <stop offset="1" stopColor="#aebdd3" />
        </linearGradient>
      </defs>
      <rect x={width * 0.1} y={h * 0.85 - width * 0.08} width={width * 0.8} height={width * 0.08} rx={width * 0.04} fill="#aebdd3" />
      {puffs.map((p, i) => (
        <circle key={i} cx={f0(p.x)} cy={f0(p.y)} r={f0(p.rad)} fill={`url(#${id}c)`} />
      ))}
      {puffs.map((p, i) => (
        <circle key={`l${i}`} cx={f0(p.x - p.rad * 0.25)} cy={f0(p.y - p.rad * 0.35)} r={f0(p.rad * 0.55)} fill="#fff" opacity=".25" />
      ))}
    </svg>
  );
}

const CLOUDS = [
  { left: "-6%", top: "14%", w: 420, seed: 3 },
  { left: "22%", top: "24%", w: 240, seed: 5 },
  { left: "68%", top: "11%", w: 300, seed: 7 },
  { left: "86%", top: "25%", w: 260, seed: 9 },
] as const;

/** Three small birds crossing the day sky, wings beating; none at night. Shapes only, CSS only. */
function Birds() {
  return (
    <span className="sky-real__birds">
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="sky-real__bird">
          <svg viewBox="0 0 40 16" width="26" height="11">
            <path className="sky-real__wing" d="M2 10 Q10 1 20 9 Q30 1 38 10 Q30 5 20 12 Q10 5 2 10 Z" />
          </svg>
        </span>
      ))}
    </span>
  );
}

export function SkyReal({ horizon = 0.5 }: { horizon?: number }) {
  const h = `${(horizon * 100).toFixed(0)}%`;
  const { phase, arc } = useSkyTime();
  // The sun (or the moon) rises on the left, is highest at midday (midnight), and sets on the right.
  const x = 8 + 84 * arc;
  const y = horizon * 100 * (0.9 - 0.7 * Math.sin(Math.PI * arc));
  return (
    <div
      className="sky-real"
      data-phase={phase}
      aria-hidden="true"
      style={{ ["--horizon" as string]: h, ["--sx" as string]: `${x.toFixed(1)}%`, ["--sy" as string]: `${y.toFixed(1)}%` }}
    >
      <span className="sky-real__stars" />
      <span className="sky-real__halo" />
      <span className="sky-real__rays" />
      <span className="sky-real__sun" />
      <span className="sky-real__moon" />
      {CLOUDS.map((c) => (
        <span key={c.seed} className="sky-real__cloud" style={{ left: c.left, top: c.top }}>
          <Cumulus width={c.w} seed={c.seed} />
        </span>
      ))}
      {phase === "noite" ? null : <Birds />}
      <svg className="sky-real__hills" viewBox="0 0 1440 300" preserveAspectRatio="none">
        <path d="M0 210L140 130L260 190L420 90L560 180L700 120L860 200L1000 100L1160 180L1300 130L1440 190V300H0Z" fill="#9cb6cf" opacity=".55" />
        <path d="M0 260L180 190L330 240L520 170L700 250L900 180L1080 240L1260 185L1440 250V300H0Z" fill="#88a98f" opacity=".6" />
      </svg>
    </div>
  );
}
