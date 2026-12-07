import type { MapSegmentState, MapStop } from "@evolum/economy/domain";
import type { MouseEvent } from "react";
import { isComingSoon, stopStateText, treasureName, type MapLabels, type MapPathLabel } from "./labels";

/**
 * Drawing of the Mapa in the A2 direction ("Futuro de papel e luz", FJ-20 to be signed): each Região is a paper island
 * floating in the night sky, and each Trecho a winding line of light between its Paradas. Hidden from assistive
 * technology: the list of the Mapa is the equivalent (RF-42). States are in words and in shape, never only in color
 * (CA2): nova is a hollow ring, em andamento half full, feita full of sun light with a check, and the line between two
 * Paradas feitas is lit and stays lit (I38). No digit, percentage or "X de Y" (CA3, I5, I41); no lock and no fog
 * (CA1). Positions come only from the catalog, never from chance (I3). Text sits on solid paper labels, never on the
 * sky (RNF-18 item 8).
 */

const WIDTH = 340;
const STEP = 84;
const TOP = 56;
const RADIUS = 20;
/** Tap area of a Parada: 60 units, 51 px or more on a 360 px wide screen (RNF-04). */
const HIT = 30;
/** The winding: the Paradas swing between two columns; each label goes to the open side. */
const COLUMNS = [96, 244] as const;
const FONT = 13;

const NIGHT = "var(--night, #101a33)";
const NEON = "var(--neon, #6fe3ff)";
const SUN = "var(--sun, #ffb547)";
const PAPER = "#ffffff";
const INK = "#14203a";

/** Glow of the Trilha colors of the A2 palette; any other color glows neon. */
const GLOWS: Readonly<Record<string, string>> = {
  "#1f5f3f": "var(--path-mind-glow, #86d1a8)",
  "#2f45a3": "var(--path-reason-glow, #9fb2ff)",
  "#6b3e91": "var(--path-ask-glow, #d2aef0)",
};
const glowOf = (color: string) => GLOWS[color.toLowerCase()] ?? NEON;

interface Placed {
  readonly stop: MapStop;
  readonly x: number;
  readonly y: number;
}

/** Width of a label for `text` (rough: system font, 0.56 em a letter, plus padding). */
const pillWidth = (text: string) => Math.ceil(text.length * FONT * 0.56) + 18;

function Pill({ x, y, text, anchor, bold = false }: { x: number; y: number; text: string; anchor: "start" | "end" | "middle"; bold?: boolean }) {
  const width = pillWidth(text);
  const left = anchor === "start" ? x : anchor === "end" ? x - width : x - width / 2;
  return (
    <g>
      <rect x={left} y={y - 15} width={width} height={22} rx={11} fill={PAPER} />
      <text x={left + width / 2} y={y} textAnchor="middle" fontSize={FONT} fontWeight={bold ? 700 : 500} fill={INK}>
        {text}
      </text>
    </g>
  );
}

const Check = ({ x, y }: { x: number; y: number }) => (
  <path d={`M ${x - 8} ${y} L ${x - 2} ${y + 6} L ${x + 9} ${y - 7}`} fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
);

/** Shape of a state: hollow ring (nova), half full (em andamento), full of sun light with a check (feita). */
function StopShape({ stop, x, y, glow, soon }: { stop: MapStop; x: number; y: number; glow: string; soon: boolean }) {
  const r = stop.boss ? RADIUS + 4 : RADIUS;
  // "Em breve": dimmer, with a dotted ring. Not a lock (RF-09 CA2): the Day simply is not published yet.
  if (soon) {
    return stop.boss ? (
      <path d={`M ${x} ${y - r} L ${x + r} ${y} L ${x} ${y + r} L ${x - r} ${y} Z`} fill={NIGHT} stroke={glow} strokeOpacity={0.6} strokeWidth={2} strokeDasharray="2 5" strokeLinecap="round" />
    ) : (
      <circle cx={x} cy={y} r={r} fill={NIGHT} stroke={glow} strokeOpacity={0.6} strokeWidth={2} strokeDasharray="2 5" strokeLinecap="round" />
    );
  }
  const fill = stop.state === "done" ? SUN : NIGHT;
  const stroke = stop.state === "done" ? SUN : glow;
  const half = stop.boss ? `M ${x} ${y - r} L ${x - r} ${y} L ${x} ${y + r} Z` : `M ${x} ${y - r} A ${r} ${r} 0 0 0 ${x} ${y + r} Z`;
  return (
    <>
      {stop.boss ? (
        <path d={`M ${x} ${y - r} L ${x + r} ${y} L ${x} ${y + r} L ${x - r} ${y} Z`} fill={fill} stroke={stroke} strokeWidth={3} />
      ) : (
        <circle cx={x} cy={y} r={r} fill={fill} stroke={stroke} strokeWidth={3} />
      )}
      {stop.state === "in_progress" ? <path d={half} fill={SUN} /> : null}
      {stop.state === "done" ? <Check x={x} y={y} /> : null}
    </>
  );
}

function lightPath(a: Placed, b: Placed): string {
  const middle = (a.y + b.y) / 2;
  return `M ${a.x} ${a.y} C ${a.x} ${middle} ${b.x} ${middle} ${b.x} ${b.y}`;
}

export interface MapTrechoDrawingProps {
  readonly path: string;
  readonly segment: MapSegmentState;
  readonly label: MapPathLabel | undefined;
  readonly labels: MapLabels;
  /** Modo calmo (RF-28): no glow and no animation (RNF-18 item 9). */
  readonly calm: boolean;
  /** `soon`: the Day is not published; it opens its "Em breve" page directly, without the dive. */
  readonly onOpenStop: (path: string, day: number, event: MouseEvent<Element>, soon: boolean) => void;
}

/** One Trecho: its title, its Paradas on a line of light, the Guardião at the end and the Treasure announced below it. */
export function MapTrechoDrawing({ path, segment, label, labels, calm, onOpenStop }: MapTrechoDrawingProps) {
  const glow = glowOf(label?.color || "#1f5f3f");
  const stops: Placed[] = segment.stops.map((stop, index) => ({ stop, x: COLUMNS[index % COLUMNS.length]!, y: TOP + index * STEP + STEP / 2 }));
  const hasTreasure = Boolean(segment.treasure && stops.some((placed) => placed.stop.boss));
  const treasureY = TOP + stops.length * STEP + 14;
  const height = hasTreasure ? treasureY + 24 : TOP + stops.length * STEP;
  const title = label?.segments[segment.id] ?? "";
  return (
    <svg viewBox={`0 0 ${WIDTH} ${height}`} className="mx-auto block h-auto w-full max-w-sm" aria-hidden="true" focusable="false" data-testid="map-drawing">
      {title ? <Pill x={WIDTH / 2} y={32} text={title} anchor="middle" bold /> : null}
      {stops.slice(1).map((placed, index) => {
        const before = stops[index]!;
        const lit = before.stop.state === "done" && placed.stop.state === "done";
        const d = lightPath(before, placed);
        return (
          <g key={placed.stop.day} data-part="light" data-lit={lit || undefined}>
            <path d={d} fill="none" stroke={lit ? SUN : glow} strokeOpacity={0.25} strokeWidth={12} strokeLinecap="round" />
            <path d={d} fill="none" stroke={lit ? SUN : NEON} strokeWidth={lit ? 3.5 : 2} strokeDasharray={lit ? undefined : "6 10"} strokeLinecap="round" />
          </g>
        );
      })}
      {stops.map(({ stop, x, y }) => {
        const right = x < WIDTH / 2;
        const textX = right ? x + RADIUS + 12 : x - RADIUS - 12;
        const anchor = right ? "start" : "end";
        const day = label?.days[stop.day];
        const soon = isComingSoon(stop, day);
        const state = stopStateText(stop, day);
        return (
          <g
            key={stop.day}
            data-part="stop"
            data-state={stop.state}
            data-suggested={stop.suggested || undefined}
            data-boss={stop.boss || undefined}
            data-soon={soon || undefined}
            className={soon ? "cursor-pointer opacity-70" : "cursor-pointer"}
            onClick={(event) => onOpenStop(path, stop.day, event, soon)}
          >
            {/* RF-42 CA2: the one suggested Parada has a soft glow; Modo calmo turns it off (glossary). */}
            {stop.suggested && !calm ? <circle className="map-glow" cx={x} cy={y} r={RADIUS + 14} fill={NEON} opacity={0.35} /> : null}
            <circle data-part="hit" cx={x} cy={y} r={HIT} fill="transparent" />
            <StopShape stop={stop} x={x} y={y} glow={glow} soon={soon} />
            <Pill x={textX} y={y + 5} text={stop.boss ? `Guardião, ${state}` : state} anchor={anchor} />
            {stop.suggested ? <Pill x={textX} y={y + 31} text="Sugerida" anchor={anchor} bold /> : null}
          </g>
        );
      })}
      {hasTreasure && segment.treasure ? (
        <g data-part="treasure" data-kept={segment.treasure.kept}>
          <path d={`M 36 ${treasureY - 12} l 10 8 l -10 14 l -10 -14 Z`} fill={segment.treasure.kept ? SUN : NIGHT} stroke={SUN} strokeWidth={2.5} />
          <Pill x={56} y={treasureY + 5} text={`${segment.treasure.kept ? "Guardado" : "Tesouro"}: ${treasureName(labels, segment.treasure.id)}`} anchor="start" />
        </g>
      ) : null}
    </svg>
  );
}

/** Symbols of a Trilha (manifest `symbol`), drawn on a 24-unit grid. Unknown names get a plain mark. */
const SYMBOLS: Readonly<Record<string, string>> = {
  sprout: "M12 21v-8M12 13c0-4 3-7 7-7 0 4-3 7-7 7zM12 15c0-3-2-6-6-6 0 3 2 6 6 6z",
};

/** The paper island of a Região, floating in the sky (A2). Decorative: the Região name is the heading beside it. */
export function MapIsland({ color, symbol, lit, calm }: { color: string; symbol: string; lit: boolean; calm: boolean }) {
  const glow = glowOf(color);
  const d = SYMBOLS[symbol];
  return (
    <svg viewBox="-80 -64 160 124" className="mx-auto block h-32 w-auto" aria-hidden="true" focusable="false" data-part="island" data-lit={lit || undefined}>
      <g className={calm ? undefined : "map-float"}>
        <circle r={58} fill={glow} opacity={lit ? 0.45 : 0.2} />
        <ellipse cy={30} rx={60} ry={16} fill={NIGHT} stroke={glow} strokeWidth={1.5} />
        <ellipse cy={25} rx={60} ry={16} fill="var(--mist, #e6edfa)" stroke={glow} strokeWidth={1.5} />
        {lit ? <circle cy={-8} r={31} fill="none" stroke={SUN} strokeWidth={2.4} /> : null}
        <circle cy={-8} r={24} fill={color} stroke={glow} strokeWidth={2} />
        <g transform="translate(-14 -22) scale(1.17)" fill="none" stroke="#ffffff" strokeWidth={2} strokeLinecap="round">
          {d ? <path d={d} /> : <circle cx={12} cy={12} r={6} />}
        </g>
      </g>
    </svg>
  );
}
