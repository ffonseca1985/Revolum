"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { artFactor, SceneryArt, TravelerArt } from "./planet-art";
import { IDENTITY, P0, project, scenery, streetLines, streetPath, walk } from "./planet-math";
import "./planet.css";

/**
 * The planet seen from Hoje (opção B, 09/12/2026): the same town, still, with the traveler at home. Decoration only:
 * nothing here is tappable or read by assistive technology, and nothing moves (RNF-18).
 */
export function PlanetBackdrop() {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 1280, h: 800 });
  useEffect(() => {
    const el = box.current;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setSize({ w: Math.round(entry.contentRect.width), h: Math.round(entry.contentRect.height) });
    });
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { w, h } = size;
  const r = Math.max(h * 1.25, w * 0.8);
  const travelerY = h * 0.7;
  const cx = w / 2;
  const cy = travelerY + r * P0[1];
  const k = Math.min(1, Math.max(0.5, Math.min(w, h * 1.6) / 1400));
  const m = useMemo(() => walk(IDENTITY, 0, 1, 0.35), []);
  const sprites = useMemo(
    () =>
      scenery([])
        .map((s) => ({ s, p: project(m, s.pos, cx, cy, r) }))
        .filter(({ p }) => p.visible && p.y < h + 80)
        .sort((a, b) => a.p.depth - b.p.depth),
    [m, cx, cy, r, h],
  );
  const d = useMemo(() => streetPath(m, streetLines(), cx, cy, r), [m, cx, cy, r]);

  return (
    <div ref={box} className="planet-backdrop">
      <div className="planet__globe" style={{ left: cx - r, top: cy - r, width: r * 2, height: r * 2 }} />
      <svg className="planet__streets" width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
        <defs>
          <clipPath id="backdrop-clip">
            <circle cx={cx} cy={cy} r={r} />
          </clipPath>
        </defs>
        <g clipPath="url(#backdrop-clip)" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ ["--street" as string]: `${Math.round(22 * k)}px` }}>
          <path className="planet__street" d={d} />
        </g>
      </svg>
      {sprites.map(({ s, p }) => (
        <div key={s.id} className="planet__sprite" style={{ visibility: "visible", transform: `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px)`, opacity: Math.min(1, 0.25 + p.depth * 2.2).toFixed(2) }}>
          <span className="planet__art" style={{ transform: `rotate(${p.tilt.toFixed(1)}deg) scale(${(p.scale * k * artFactor(s.kind)).toFixed(3)})` }}>
            <SceneryArt kind={s.kind} tone={s.tone} />
          </span>
        </div>
      ))}
      <span className="planet__traveler planet__traveler--still" style={{ left: cx, top: travelerY, ["--k" as string]: k.toFixed(3) }}>
        <TravelerArt />
      </span>
    </div>
  );
}
