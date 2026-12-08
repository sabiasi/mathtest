"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePauseOffscreen } from "./usePauseOffscreen";

/**
 * A string of little coloured lights hanging in soft loops under the header. Purely decoration:
 * clicks go through it, screen readers skip it.
 *
 * Built to cost almost nothing: the wire and the bulbs are ONE still picture (drawn once), and
 * the twinkle is three see-through "glow" layers on top, each holding every third bulb's glow.
 * Only the layers' opacity is animated — the graphics card does that without redrawing anything.
 * (The first version animated ~90 blurred SVG shapes, which made the browser repaint the whole
 * strip 60 times a second.)
 */

const SPACING = 64; // px between the hooks of the wire
const SAG = 11; // how far each loop of wire hangs down
const COLOURS = ["#ef4444", "#facc15", "#22c55e", "#3b82f6", "#ec4899", "#f97316", "#a78bfa"];
const GROUPS = 3;

type Bulb = { x: number; y: number; angle: number; colour: number; i: number };

export function Garland() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const id = useId().replace(/:/g, "");
  usePauseOffscreen(ref);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const loops = Math.max(1, Math.ceil(width / SPACING));
  const step = width / loops;
  let wire = "M0 2";
  const bulbs: Bulb[] = [];
  for (let i = 0; i < loops; i++) {
    const x0 = i * step;
    wire += ` Q${x0 + step / 2} ${2 + SAG * 2} ${x0 + step} 2`;
    // Two bulbs per loop, hanging from the curve and tilted with it.
    for (const t of [0.3, 0.72]) {
      const y = 2 + 2 * SAG * 2 * t * (1 - t); // height of the quadratic curve at t
      const slope = (2 * SAG * 2 * (1 - 2 * t)) / step;
      const n = bulbs.length;
      bulbs.push({ x: x0 + step * t, y, angle: ((Math.atan(slope) * 180) / Math.PI) * 0.6, colour: (n * 3) % COLOURS.length, i: n });
    }
  }
  const place = (b: Bulb) => `translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${b.angle.toFixed(1)})`;

  return (
    <div ref={ref} aria-hidden="true" data-festive-garland="" className="festive-fade-in pointer-events-none absolute inset-x-0 top-full h-9 overflow-hidden print:hidden">
      {width > 0 && (
        <>
          {/* the still picture: wire, caps, bulbs (a little dim) */}
          <svg width={width} height={36} viewBox={`0 0 ${width} 36`} className="absolute inset-0">
            <path d={wire} fill="none" stroke="var(--garland-wire)" strokeWidth="1.6" />
            {bulbs.map((b) => (
              <g key={b.i} transform={place(b)}>
                <rect x="-2.2" y="0" width="4.4" height="4" rx="1" fill="var(--garland-wire)" />
                <ellipse cx="0" cy="9.5" rx="3.6" ry="5.6" fill={COLOURS[b.colour]} opacity="0.6" />
                <ellipse cx="-1.2" cy="7.6" rx="1" ry="1.8" fill="#fff" opacity="0.55" />
              </g>
            ))}
          </svg>
          {/* the glow layers: soft halo (a gradient, no blur filter) + the bulb at full colour */}
          {Array.from({ length: GROUPS }, (_, group) => (
            <svg
              key={group}
              width={width}
              height={36}
              viewBox={`0 0 ${width} 36`}
              className="festive-layer-twinkle absolute inset-0"
              style={{ animationDuration: `${2.6 + group * 0.7}s`, animationDelay: `${-group * 1.1}s` }}
            >
              <defs>
                {COLOURS.map((c, k) => (
                  <radialGradient key={c} id={`${id}-${group}-${k}`}>
                    <stop offset="0" stopColor={c} stopOpacity="0.7" />
                    <stop offset="1" stopColor={c} stopOpacity="0" />
                  </radialGradient>
                ))}
              </defs>
              {bulbs
                .filter((b) => b.i % GROUPS === group)
                .map((b) => (
                  <g key={b.i} transform={place(b)}>
                    <circle cx="0" cy="10" r="11" fill={`url(#${id}-${group}-${b.colour})`} />
                    <ellipse cx="0" cy="9.5" rx="3.6" ry="5.6" fill={COLOURS[b.colour]} />
                    <ellipse cx="-1.2" cy="7.6" rx="1" ry="1.8" fill="#fff" opacity="0.6" />
                  </g>
                ))}
            </svg>
          ))}
        </>
      )}
    </div>
  );
}
