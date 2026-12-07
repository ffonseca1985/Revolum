import type { MapSegmentState, MapStop } from "@evolum/economy/domain";
import type { MouseEvent } from "react";
import { isComingSoon, mapDayTitle, stopStateText, treasureName, type MapLabels, type MapPathLabel } from "./labels";
import { PathGlyph } from "./path-symbols";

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
const TOP = 48;
const RADIUS = 20;
/** Tap area of a Parada: 60 units, 51 px or more on a 360 px wide screen (RNF-04). */
const HIT = 30;
/** The winding: the Paradas swing between two columns; each label goes to the open side. */
const COLUMNS = [96, 244] as const;
const FONT = 13;
const STOP_LABEL_WIDTH = 175;

const NIGHT = "var(--night, #101a33)";
const SUN = "var(--sun, #ffb547)";
const PAPER = "#ffffff";
const INK = "#14203a";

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

function TrailScenery({ height, glow, stone }: { height: number; glow: string; stone: boolean }) {
  return (
    <g pointerEvents="none" aria-hidden="true" data-part="trail-scenery">
      <g transform={`scale(1 ${height / 380})`}>
        <path d="M0 18c35 8 56 49 42 80-16 36 24 56 18 103-5 40-37 48-28 84 8 22 25 40 18 95H0Z" fill={glow} opacity=".08" />
        <path d="M340 11c-25 24-67 32-64 75 3 40 49 41 41 88-5 35-41 42-42 81-1 43 34 54 19 125h46Z" fill={glow} opacity=".09" />
        <path d="M3 74c38 29 11 65 34 103M329 74c-30 47 10 65-4 113M4 274c23 37 22 60 7 86M329 271c-25 33-26 57-16 87" fill="none" stroke={glow} strokeWidth="1.3" opacity=".26" />
      </g>
      <path d={stone ? "m17 107 11-31 13 31Zm24 4 7-24 13 22Z" : "M31 110c-12-6-18-16-18-26 11 3 16 11 18 26Zm0 0c2-14 8-21 18-23-2 12-8 18-18 23Z"} fill={glow} opacity=".44" />
      <path d={stone ? "m281 158 14-41 20 36Zm31-3 9-25 9 20Z" : "M298 155c-12-9-16-22-12-35 11 9 15 21 12 35Zm1-3c6-18 16-23 28-25-6 13-15 22-28 25Z"} fill={glow} opacity=".28" />
    </g>
  );
}

export interface MapTrechoDrawingProps {
  readonly path: string;
  readonly segment: MapSegmentState;
  readonly label: MapPathLabel | undefined;
  readonly labels: MapLabels;
  readonly glow: string;
  /** Modo calmo (RF-28): no glow and no animation (RNF-18 item 9). */
  readonly calm: boolean;
  /** `soon`: the Day is not published; it opens its "Em breve" page directly, without the dive. */
  readonly onOpenStop: (path: string, day: number, event: MouseEvent<Element>, soon: boolean) => void;
}

/** One Trecho: its title, its Paradas on a line of light, the Guardião at the end and the Treasure announced below it. */
export function MapTrechoDrawing({ path, segment, label, labels, glow, calm, onOpenStop }: MapTrechoDrawingProps) {
  const stops: Placed[] = segment.stops.map((stop, index) => ({ stop, x: COLUMNS[index % COLUMNS.length]!, y: TOP + index * STEP + STEP / 2 }));
  const hasTreasure = Boolean(segment.treasure && stops.some((placed) => placed.stop.boss));
  const treasureY = TOP + stops.length * STEP + 14;
  const height = hasTreasure ? treasureY + 24 : TOP + stops.length * STEP;
  const title = label?.segments[segment.id] ?? "";
  return (
    <svg viewBox={`0 0 ${WIDTH} ${height}`} className="mx-auto block h-auto w-full max-w-sm" aria-hidden="true" focusable="false" data-testid="map-drawing">
      <TrailScenery height={height} glow={glow} stone={label?.symbol === "triangle-dots"} />
      {title ? <Pill x={WIDTH / 2} y={32} text={title} anchor="middle" bold /> : null}
      {stops.slice(1).map((placed, index) => {
        const before = stops[index]!;
        const lit = before.stop.state === "done" && placed.stop.state === "done";
        const d = lightPath(before, placed);
        return (
          <g key={placed.stop.day} data-part="light" data-lit={lit || undefined}>
            <path d={d} fill="none" stroke={lit ? SUN : glow} strokeOpacity={lit ? 0.26 : 0.18} strokeWidth={15} strokeLinecap="round" />
            <path d={d} fill="none" stroke={lit ? SUN : glow} strokeWidth={lit ? 3.5 : 2} strokeDasharray={lit ? undefined : "5 9"} strokeLinecap="round" />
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
        const title = mapDayTitle(day);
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
            {/* RF-42 CA2: the one suggested Parada has a soft glow in the light of its Região; Modo calmo turns it off. */}
            {stop.suggested && !calm ? <circle className="map-glow" cx={x} cy={y} r={RADIUS + 14} fill={glow} opacity={0.35} /> : null}
            <circle data-part="hit" cx={x} cy={y} r={HIT} fill="transparent" />
            <g pointerEvents="none" transform={`translate(${x} ${y + 16})`}>
              <path d="m-25 3 12 11 19 2 19-12-11 4-18 2-15-3Z" fill={glow} opacity={soon ? 0.2 : 0.35} />
              <path d="M-25 3-18-3 7-5 25 4 14 8-4 10-19 7Z" fill={glow} opacity={soon ? 0.32 : 0.7} />
            </g>
            <StopShape stop={stop} x={x} y={y} glow={glow} soon={soon} />
            {title ? (
              <foreignObject x={right ? textX : textX - STOP_LABEL_WIDTH} y={y - 32} width={STOP_LABEL_WIDTH} height={75}>
                <div className={`map-stop-label${right ? "" : " map-stop-label--left"}`}>
                  <div className="map-stop-label__paper">
                    <strong>{title}</strong>
                    <div className="map-stop-label__state">
                      <span>{stop.boss ? `Guardião, ${state}` : state}</span>
                      {stop.suggested ? <span className="map-stop-label__suggested">Sugerida</span> : null}
                    </div>
                  </div>
                </div>
              </foreignObject>
            ) : (
              <>
                <Pill x={textX} y={y + 5} text={stop.boss ? `Guardião, ${state}` : state} anchor={anchor} />
                {stop.suggested ? <Pill x={textX} y={y + 31} text="Sugerida" anchor={anchor} bold /> : null}
              </>
            )}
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

/**
 * The paper island of a Região, floating in the sky (A2): the symbol of the Trilha, a line of white light on a disk of
 * its color, ringed by its glow. Decorative: the Região name is the heading below it (RNF-04).
 */
export function MapIsland({ color, glow, symbol, lit, calm }: { color: string; glow: string; symbol: string; lit: boolean; calm: boolean }) {
  return (
    <svg viewBox="-80 -52 160 113" className="map-island" aria-hidden="true" focusable="false" data-part="island" data-symbol={symbol} data-lit={lit || undefined}>
      <g className={calm ? undefined : "map-float"}>
        <circle cy={2} r={47} fill={glow} opacity={lit ? 0.38 : 0.18} />
        <path d="M-72 23-33 7 14 11 68 26 39 42 10 56-20 48-51 41Z" fill={NIGHT} />
        <path d="M-72 20-27 5 13 9 68 23 37 35-8 40-44 31Z" fill={glow} />
        <path d="m-72 20 28 11 36 9 45-5-27 18-30-7-31-7Z" fill={color} />
        <path d="m-72 20 28 11 36 9 45-5 31-12" fill="none" stroke="#ffffff" strokeOpacity=".75" strokeWidth="1" />
        {lit ? <circle cy={-8} r={33} fill="none" stroke={SUN} strokeWidth={2.4} /> : null}
        <circle cy={-8} r={26} fill={color} stroke="#fff" strokeWidth={2} />
        <g transform="translate(-16.8 -24.8) scale(1.4)" color="#ffffff">
          <PathGlyph symbol={symbol} strokeWidth={1.8} />
        </g>
      </g>
    </svg>
  );
}
