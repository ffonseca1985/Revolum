"use client";

import { forwardRef, useImperativeHandle, useMemo, useRef, type CSSProperties } from "react";
import type { MiniSnap } from "./engine";
import { FENCE_LAT, lotCenter, offset, R, roadFrame, roadPoint, ROADS, STREET, type StreetLot, type StreetPlace } from "./places";

/**
 * Mapa pequeno (fundador, 24/12/2026: "ter um mapa e sabermos onde estamos indo, mas esse mapinha tem que ser pequeno,
 * mas visual, não tampar tudo"). A round view from above of the planet around the walker, turning with them (ahead is
 * up, a tiny N marks the north): the blocks along the streets, the pasture, Casa and the Regiões in their colors, the
 * philosophers, other people, the walker in the middle and, when a click sent them somewhere, the way and the pin.
 * It covers a wide part of the planet (wider when the places are far), and Casa or the place the walker is going to
 * stays on the rim as an arrow when it is outside. Drawn on a 2D canvas only when the engine asks (about ten times a
 * second while something moves); no loop of its own.
 */

/** Radius of the view in radians of the planet: 0.65 is about 155 m, 1.2 about 290 m. */
const RANGE_MIN = 0.65;
const RANGE_MAX = 1.2;
const ROAD_LINES = ROADS.map((road) => Array.from({ length: 361 }, (_, i) => roadPoint(road, i)));
const FENCE: P3[] = (() => {
  const c = Math.cos((FENCE_LAT * Math.PI) / 180);
  const s = Math.sin((FENCE_LAT * Math.PI) / 180);
  return Array.from({ length: 180 }, (_, i) => {
    const a = (i * 2 * Math.PI) / 180;
    return [Math.sin(a) * c, s, Math.cos(a) * c] as const;
  });
})();

type P3 = readonly [number, number, number];
const dot = (a: P3, b: P3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: P3, b: P3): P3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const angle = (a: P3, b: P3) => Math.acos(Math.max(-1, Math.min(1, dot(a, b))));

export interface MinimapHandle {
  draw(snap: MiniSnap): void;
}

export interface MinimapProps {
  readonly places: readonly StreetPlace[];
  readonly lots: readonly StreetLot[];
  readonly figureNames: Readonly<Record<string, string>>;
  readonly guestColors: Readonly<Record<string, string>>;
  readonly onPick: (place: StreetPlace) => void;
  readonly onZoomOut: () => void;
  readonly onHide: () => void;
}

export const Minimap = forwardRef<MinimapHandle, MinimapProps>(function Minimap(
  { places, lots, figureNames, guestColors, onPick, onZoomOut, onHide },
  ref,
) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const dots = useRef(new Map<string, HTMLButtonElement>());
  const range = useRef(0.8);
  const color = useMemo(() => new Map(places.map((pl) => [pl.id, pl.color])), [places]);
  const blocks = useMemo(
    () =>
      lots.map((lot) => {
        const c = lotCenter(lot.road, lot.t, lot.side);
        const f = roadFrame(lot.road, c);
        const w = (lot.width - 1.5) / 2;
        const d = (STREET.lotDepth - 2) / 2;
        const corner = (a: number, b: number) => offset(offset(c, f.along, a), f.side, b) as P3;
        return { at: c as P3, place: lot.place?.id ?? null, quad: [corner(-w, -d), corner(w, -d), corner(w, d), corner(-w, d)] };
      }),
    [lots],
  );

  useImperativeHandle(
    ref,
    () => ({
      draw(snap) {
        const c = canvas.current;
        const ctx = c?.getContext("2d");
        if (!c || !ctx) return;
        const size = c.clientWidth;
        if (size < 8) return;
        const dpr = Math.min(2, devicePixelRatio || 1);
        if (c.width !== Math.round(size * dpr)) {
          c.width = Math.round(size * dpr);
          c.height = Math.round(size * dpr);
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const r = size / 2;
        const up = snap.at;
        const ahead = snap.heading;
        const right = cross(ahead, up);
        // Wide enough to show the two nearest places well inside the rim, or more when they are far (within limits).
        const near = snap.places.map((pl) => angle(pl.at, up)).sort((a, b) => a - b);
        const want = Math.min(RANGE_MAX, Math.max(RANGE_MIN, (near[1] ?? near[0] ?? RANGE_MIN) * 1.3));
        range.current += (want - range.current) * (Math.abs(want - range.current) < 0.01 ? 1 : 0.35);
        const span = range.current;
        const px = (r - 5) / span;
        // Azimuthal equidistant: distance on the planet becomes distance from the middle, so far things keep their size.
        const raw = (q: P3): [number, number, number] => {
          const cz = dot(q, up);
          const th = Math.acos(Math.max(-1, Math.min(1, cz)));
          const tx = dot(q, right);
          const ty = dot(q, ahead);
          const len = Math.hypot(tx, ty) || 1;
          return [r + (tx / len) * th * px, r - (ty / len) * th * px, th];
        };
        const proj = (q: P3, slack = 1): [number, number] | null => {
          const s = raw(q);
          return s[2] <= span * slack ? [s[0], s[1]] : null;
        };
        ctx.clearRect(0, 0, size, size);
        ctx.save();
        ctx.beginPath();
        ctx.arc(r, r, r - 1, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(246, 242, 232, 0.94)";
        ctx.fill();
        ctx.clip();
        // The pasture, south of the fence: the walker north of it sees it as everything beyond the fence line.
        const fence = FENCE.map(raw).filter((s) => s[2] < Math.PI * 0.97);
        if (fence.length > 2) {
          ctx.beginPath();
          const north = (Math.asin(Math.max(-1, Math.min(1, up[1]))) * 180) / Math.PI > FENCE_LAT;
          if (north) ctx.rect(-size * 20, -size * 20, size * 41, size * 41);
          fence.forEach((s, i) => (i ? ctx.lineTo(s[0], s[1]) : ctx.moveTo(s[0], s[1])));
          ctx.closePath();
          ctx.fillStyle = "#cddfb3";
          ctx.fill("evenodd");
        }
        // Blocks along the streets (the places' lots in their colors).
        for (const b of blocks) {
          if (angle(b.at, up) > span * 1.15) continue;
          ctx.beginPath();
          b.quad.forEach((q, i) => {
            const s = raw(q);
            if (i) ctx.lineTo(s[0], s[1]);
            else ctx.moveTo(s[0], s[1]);
          });
          ctx.closePath();
          const pc = b.place ? color.get(b.place) : null;
          ctx.globalAlpha = pc ? 0.45 : 1;
          ctx.fillStyle = pc ?? "#dccfb5";
          ctx.fill();
          ctx.globalAlpha = 1;
        }
        // Streets.
        ctx.strokeStyle = "#8c7b5a";
        ctx.lineWidth = Math.max(2.5, ((STREET.roadHalf * 2) / R) * px);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (const line of ROAD_LINES) {
          ctx.beginPath();
          let pen = false;
          for (const q of line) {
            const s = proj(q, 1.15);
            if (!s) {
              pen = false;
              continue;
            }
            if (pen) ctx.lineTo(s[0], s[1]);
            else ctx.moveTo(s[0], s[1]);
            pen = true;
          }
          ctx.stroke();
        }
        // The way of a walk started by a click, and its pin.
        const dest = snap.route.length ? snap.route[snap.route.length - 1]! : null;
        if (dest) {
          ctx.strokeStyle = "#0b7a6e";
          ctx.lineWidth = 2;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(r, r);
          for (const q of snap.route) {
            const s = raw(q);
            ctx.lineTo(s[0], s[1]);
          }
          ctx.stroke();
          ctx.setLineDash([]);
          const end = proj(dest);
          if (end) {
            ctx.fillStyle = "#0b7a6e";
            ctx.beginPath();
            ctx.arc(end[0], end[1] - 5, 3.5, 0, Math.PI * 2);
            ctx.moveTo(end[0] - 3, end[1] - 4);
            ctx.lineTo(end[0], end[1]);
            ctx.lineTo(end[0] + 3, end[1] - 4);
            ctx.fill();
          }
        }
        const dotAt = (q: P3, fill: string, radius: number) => {
          const s = proj(q);
          if (!s) return;
          ctx.beginPath();
          ctx.arc(s[0], s[1], radius, 0, Math.PI * 2);
          ctx.fillStyle = fill;
          ctx.fill();
          ctx.lineWidth = 1.5;
          ctx.strokeStyle = "#ffffff";
          ctx.stroke();
        };
        for (const f of snap.figures) dotAt(f.at, "#4a5570", 2.5);
        for (const g of snap.guests) dotAt(g.at, guestColors[g.id] ?? "#14203a", 3.5);
        // Places: the buttons over the canvas are the dots (focusable, with their names). Casa, and the place the
        // walker is going to, stay on the rim as a small arrow pointing to them when they are outside.
        const target = dest ? snap.places.find((pl) => angle(pl.at, dest) < 30 / R) : undefined;
        let destOnRim = false;
        for (const pl of snap.places) {
          const el = dots.current.get(pl.id);
          if (!el) continue;
          const s = raw(pl.at);
          const inside = s[2] <= span;
          const pinned = pl.id === "casa" || pl.id === target?.id;
          if (!inside && !pinned) {
            el.style.visibility = "hidden";
            continue;
          }
          el.style.visibility = "visible";
          if (inside) {
            el.removeAttribute("data-edge");
            el.style.transform = `translate(${s[0].toFixed(1)}px, ${s[1].toFixed(1)}px)`;
          } else {
            const a = Math.atan2(s[0] - r, r - s[1]);
            const rr = r - 7;
            el.setAttribute("data-edge", "");
            el.style.transform = `translate(${(r + Math.sin(a) * rr).toFixed(1)}px, ${(r - Math.cos(a) * rr).toFixed(1)}px)`;
            el.style.setProperty("--a", `${a.toFixed(3)}rad`);
            if (pl.id === target?.id) destOnRim = true;
          }
        }
        ctx.restore();
        // A destination that is no place (a click on the ground) and is outside: a teal arrow on the rim.
        if (dest && !target && !destOnRim && !proj(dest)) {
          const s = raw(dest);
          const a = Math.atan2(s[0] - r, r - s[1]);
          ctx.save();
          ctx.translate(r + Math.sin(a) * (r - 7), r - Math.cos(a) * (r - 7));
          ctx.rotate(a);
          ctx.beginPath();
          ctx.moveTo(0, -5);
          ctx.lineTo(4.5, 3);
          ctx.lineTo(-4.5, 3);
          ctx.closePath();
          ctx.fillStyle = "#0b7a6e";
          ctx.fill();
          ctx.restore();
        }
        // The walker in the middle, ahead is up.
        ctx.beginPath();
        ctx.moveTo(r, r - 7);
        ctx.lineTo(r + 5, r + 5);
        ctx.lineTo(r, r + 2.5);
        ctx.lineTo(r - 5, r + 5);
        ctx.closePath();
        ctx.fillStyle = "#2f45a3";
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = "#ffffff";
        ctx.stroke();
        // North, a tiny N on the rim.
        const north: P3 = [0, 1, 0];
        const nx = dot(north, right);
        const ny = dot(north, ahead);
        const len = Math.hypot(nx, ny);
        if (len > 1e-3) {
          const a = Math.atan2(nx / len, ny / len);
          ctx.font = "700 9px system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = "#14203a";
          ctx.fillText("N", r + Math.sin(a) * (r - 8), r - Math.cos(a) * (r - 8));
        }
        ctx.beginPath();
        ctx.arc(r, r, r - 1, 0, Math.PI * 2);
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#ffffff";
        ctx.stroke();
      },
    }),
    [guestColors, blocks, color],
  );

  return (
    <nav className="minimap" aria-label="Mapa pequeno">
      <canvas ref={canvas} className="minimap__canvas" aria-hidden="true" onClick={onZoomOut} title="Ver do alto" />
      {places.map((pl) => (
        <button
          key={pl.id}
          type="button"
          className="minimap__dot"
          data-home={pl.kind === "home" || undefined}
          style={{ "--c": pl.color } as CSSProperties}
          ref={(el) => {
            if (el) dots.current.set(pl.id, el);
            else dots.current.delete(pl.id);
          }}
          onClick={() => onPick(pl)}
          aria-label={`Ir até ${pl.title}`}
        >
          <span className="minimap__name">{pl.title}</span>
        </button>
      ))}
      <span className="sr-only">{Object.values(figureNames).join(", ")}</span>
      <button type="button" className="minimap__hide" aria-label="Esconder o mapa pequeno" onClick={onHide}>
        <span aria-hidden="true">–</span>
      </button>
    </nav>
  );
});
