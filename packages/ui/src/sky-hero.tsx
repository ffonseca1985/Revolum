import type { ReactNode } from "react";

export interface SkyHeroProps {
  /** Reading content: it sits on a solid card in front of the sky, never on the sky itself (RNF-18 item 8). */
  children: ReactNode;
}

/**
 * Night sky with a small tree of light on the horizon, and a solid card in front of it: two layers in depth (A2).
 * Pure CSS and static SVG; the stars twinkle slowly and stop in calm mode. The drawing is decorative.
 */
export function SkyHero({ children }: SkyHeroProps) {
  return (
    <div className="flex flex-col">
      <div aria-hidden="true" className="ev-sky h-32 rounded-t-3xl">
        <svg viewBox="0 0 320 128" preserveAspectRatio="xMidYMax meet" className="absolute inset-0 size-full overflow-visible">
          <path d="M-600 108 Q-300 96 0 112 Q80 92 160 104 T320 98 Q620 90 920 106 V128 H-600Z" fill="#2f4a9a" opacity="0.7" />
          <path d="M-600 120 Q-300 108 0 122 Q90 106 180 116 T320 112 Q620 104 920 118 V128 H-600Z" fill="#1b2a63" />
          <g transform="translate(160 38)">
            <circle r="30" fill="#6fe3ff" opacity="0.16" />
            <path d="M0 66 V8 M0 30 L-16 14 M0 22 L15 8 M0 42 L-11 32 M0 40 L12 30" stroke="#ffd27a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <circle cx="-16" cy="14" r="3.5" fill="#86d1a8" />
            <circle cx="15" cy="8" r="3.5" fill="#9fb2ff" />
            <circle cx="0" cy="8" r="4" fill="#ffb547" />
            <circle cx="-11" cy="32" r="3" fill="#d2aef0" />
            <circle cx="12" cy="30" r="3" fill="#6fe3ff" />
          </g>
        </svg>
      </div>
      <div className="ev-glass -mt-6 flex flex-col gap-4 rounded-3xl p-5">{children}</div>
    </div>
  );
}
