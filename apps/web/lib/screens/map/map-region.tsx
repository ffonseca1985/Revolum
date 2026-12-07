import type { MapRegion, MapSegmentState, MapStop } from "@evolum/economy/domain";
import { stopStateText, treasureName, type MapLabels, type MapPathLabel } from "./labels";

/**
 * Provisional drawing of one Região (J6): a winding path with its Trechos and Paradas. No chosen style (FJ-20), only
 * plain SVG. Hidden from assistive technology: the list of the Mapa is the equivalent (RF-42). States are in words and
 * in shape, never only in color (CA2). No digit, percentage or "X de Y" (CA3, I5, I41); no lock and no fog (CA1, I38).
 * Positions come only from the catalog, never from chance (I3).
 */

const WIDTH = 340;
const STEP = 76;
const HEADER = 44;
const RADIUS = 20;
/** The winding: the Paradas swing between these columns. */
const COLUMNS = [170, 250, 170, 90] as const;

interface Placed {
  readonly stop: MapStop;
  readonly x: number;
  readonly y: number;
}

function layout(region: MapRegion) {
  const segments: { id: string; y: number; treasure: MapSegmentState["treasure"]; boss: Placed | null }[] = [];
  const stops: Placed[] = [];
  let y = 0;
  let index = 0;
  for (const segment of region.segments) {
    segments.push({ id: segment.id, y: y + 28, treasure: segment.treasure, boss: null });
    y += HEADER;
    for (const stop of segment.stops) {
      const placed = { stop, x: COLUMNS[index % COLUMNS.length]!, y: y + STEP / 2 };
      stops.push(placed);
      if (stop.boss) segments[segments.length - 1] = { ...segments[segments.length - 1]!, boss: placed };
      y += STEP;
      index += 1;
    }
  }
  return { segments, stops, height: y + 12 };
}

function trail(stops: readonly Placed[]): string {
  return stops
    .map((point, index) => {
      if (index === 0) return `M ${point.x} ${point.y}`;
      const before = stops[index - 1]!;
      const middle = (before.y + point.y) / 2;
      return `C ${before.x} ${middle} ${point.x} ${middle} ${point.x} ${point.y}`;
    })
    .join(" ");
}

/** Shape of a state: hollow (nova), half full (em andamento), full with a check (feita). */
function StopShape({ stop, x, y, color }: { stop: MapStop; x: number; y: number; color: string }) {
  if (stop.boss) {
    const d = `M ${x} ${y - RADIUS - 4} L ${x + RADIUS + 4} ${y} L ${x} ${y + RADIUS + 4} L ${x - RADIUS - 4} ${y} Z`;
    return (
      <>
        <path d={d} fill={stop.state === "done" ? color : "#ffffff"} stroke={color} strokeWidth={3} />
        {stop.state === "in_progress" ? <path d={`M ${x} ${y - RADIUS - 4} L ${x - RADIUS - 4} ${y} L ${x} ${y + RADIUS + 4} Z`} fill={color} /> : null}
        {stop.state === "done" ? <Check x={x} y={y} /> : null}
      </>
    );
  }
  return (
    <>
      <circle cx={x} cy={y} r={RADIUS} fill={stop.state === "done" ? color : "#ffffff"} stroke={color} strokeWidth={3} />
      {stop.state === "in_progress" ? <path d={`M ${x} ${y - RADIUS} A ${RADIUS} ${RADIUS} 0 0 0 ${x} ${y + RADIUS} Z`} fill={color} /> : null}
      {stop.state === "done" ? <Check x={x} y={y} /> : null}
    </>
  );
}

const Check = ({ x, y }: { x: number; y: number }) => (
  <path d={`M ${x - 8} ${y} L ${x - 2} ${y + 6} L ${x + 9} ${y - 7}`} fill="none" stroke="#ffffff" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
);

export interface MapRegionDrawingProps {
  readonly region: MapRegion;
  readonly path: MapPathLabel | undefined;
  readonly labels: MapLabels;
  /** Modo calmo (RF-28): no glow and no animation (RNF-18 item 9). */
  readonly calm: boolean;
  readonly onOpenStop: (path: string, day: number) => void;
}

export function MapRegionDrawing({ region, path, labels, calm, onOpenStop }: MapRegionDrawingProps) {
  const color = path?.color || "#1f5f3f";
  const { segments, stops, height } = layout(region);
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${height}`}
      width={WIDTH}
      height={height}
      className="mx-auto h-auto w-full max-w-sm"
      aria-hidden="true"
      focusable="false"
      data-testid="map-drawing"
    >
      <path d={trail(stops)} fill="none" stroke={color} strokeOpacity={0.35} strokeWidth={10} strokeLinecap="round" />
      {segments.map((segment) => (
        <g key={segment.id} data-part="segment">
          <text x={16} y={segment.y} className="fill-ink text-base font-semibold">
            {path?.segments[segment.id] ?? ""}
          </text>
          {segment.treasure && segment.boss ? (
            <g data-part="treasure" data-kept={segment.treasure.kept}>
              <path
                d={`M ${WIDTH - 40} ${segment.boss.y - 12} l 10 8 l -10 14 l -10 -14 Z`}
                fill={segment.treasure.kept ? color : "#ffffff"}
                stroke={color}
                strokeWidth={2.5}
              />
              <text x={WIDTH - 56} y={segment.boss.y + 30} textAnchor="end" className="fill-ink text-sm">
                {treasureName(labels, segment.treasure.id)}
              </text>
            </g>
          ) : null}
        </g>
      ))}
      {stops.map(({ stop, x, y }) => {
        const left = x > WIDTH / 2;
        const textX = left ? x - RADIUS - 10 : x + RADIUS + 10;
        const anchor = left ? "end" : "start";
        return (
          <g
            key={stop.day}
            data-part="stop"
            data-state={stop.state}
            data-suggested={stop.suggested || undefined}
            data-boss={stop.boss || undefined}
            className="cursor-pointer"
            onClick={() => onOpenStop(region.path, stop.day)}
          >
            {/* RF-42 CA2: the one suggested Stop has a soft glow; Modo calmo turns it off (glossary). */}
            {stop.suggested && !calm ? <circle className="map-glow" cx={x} cy={y} r={RADIUS + 12} fill={color} opacity={0.3} /> : null}
            {/* Touch target of 48 px or more (RNF-04). */}
            <circle cx={x} cy={y} r={RADIUS + 8} fill="transparent" />
            <StopShape stop={stop} x={x} y={y} color={color} />
            <text x={textX} y={y + 5} textAnchor={anchor} className="fill-ink text-sm">
              {stop.boss ? `Guardião, ${stopStateText(stop, path?.days[stop.day])}` : stopStateText(stop, path?.days[stop.day])}
            </text>
            {stop.suggested ? (
              <text x={textX} y={y + 24} textAnchor={anchor} className="fill-ink text-sm font-semibold">
                Sugerida
              </text>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
