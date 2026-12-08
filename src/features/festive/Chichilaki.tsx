"use client";

import { useId } from "react";

/**
 * A chichilaki (ჩიჩილაკი): the Georgian New Year tree, a hazelnut branch shaved into long curly
 * white shavings that hang in tiers like a beard. Ours is decorated with red berries, dried
 * orange slices, two churchkhelas and little twinkling lights. Original drawing, made in code.
 *
 * The drawing itself never changes (drawn once). The lights are two separate see-through layers
 * on top whose opacity fades in and out: the graphics card does that without redrawing the
 * hundreds of shavings.
 */

const CX = 100;

/** The tiers of shavings, top first: where each starts (narrow) and ends (wide). */
const TIERS = [
  { yTop: 30, wTop: 3, yBot: 88, wBot: 30 },
  { yTop: 66, wTop: 8, yBot: 140, wBot: 50 },
  { yTop: 114, wTop: 14, yBot: 194, wBot: 70 },
  { yTop: 166, wTop: 20, yBot: 246, wBot: 88 },
];

/** A small repeatable "random" number for strand wobble (same drawing every time). */
function wobble(n: number) {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function tierShapes(tier: (typeof TIERS)[number], index: number) {
  const { yTop, wTop, yBot, wBot } = tier;
  const count = Math.round(wBot / 4.2);
  const strands: string[] = [];
  const curls: { x: number; y: number }[] = [];
  for (let s = 0; s <= count; s++) {
    const u = (s / count) * 2 - 1; // -1 … 1 across the tier
    const x0 = CX + wTop * u;
    const x1 = CX + wBot * u;
    // The middle hangs lowest, the sides curl up a little (a soft round hem).
    const y1 = yBot - (1 - Math.cos((u * Math.PI) / 2)) * 10 + wobble(index * 50 + s) * 4;
    const bend = (wobble(index * 70 + s) - 0.5) * 7;
    strands.push(`M${x0.toFixed(1)} ${yTop} C${(x0 + bend).toFixed(1)} ${(yTop + (y1 - yTop) * 0.45).toFixed(1)} ${(x1 - bend).toFixed(1)} ${(yTop + (y1 - yTop) * 0.7).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`);
    curls.push({ x: x1, y: y1 });
  }
  // The body: from the narrow top down both sides, along the curly hem.
  let body = `M${CX - wTop} ${yTop} L${CX + wTop} ${yTop} L${curls[curls.length - 1].x} ${curls[curls.length - 1].y}`;
  for (let i = curls.length - 2; i >= 0; i--) {
    const a = curls[i + 1];
    const b = curls[i];
    body += ` Q${((a.x + b.x) / 2).toFixed(1)} ${(Math.max(a.y, b.y) + 5).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
  }
  return { body: `${body} Z`, strands, curls };
}

const LIGHTS = [
  [88, 74],
  [114, 104],
  [80, 128],
  [122, 160],
  [70, 182],
  [100, 214],
  [138, 226],
  [58, 232],
];

export function Chichilaki({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <span className={`relative block ${className}`}>
      <Tree />
      {[0, 1].map((group) => (
        <svg
          key={group}
          viewBox="0 0 200 290"
          aria-hidden="true"
          className="festive-layer-twinkle absolute inset-0 size-full"
          style={{ animationDuration: `${2 + group * 0.6}s`, animationDelay: `${-group * 0.9}s` }}
        >
          <defs>
            <radialGradient id={`${id}-light-${group}`}>
              <stop offset="0" stopColor="#fff7cc" />
              <stop offset="0.4" stopColor="#facc15" stopOpacity="0.85" />
              <stop offset="1" stopColor="#facc15" stopOpacity="0" />
            </radialGradient>
          </defs>
          {LIGHTS.filter((_, i) => i % 2 === group).map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill={`url(#${id}-light-${group})`} />
          ))}
          {/* a sparkle on the tip */}
          {group === 0 && <path d="M100 0 l1.6 4.4 4.4 1.6 -4.4 1.6 -1.6 4.4 -1.6 -4.4 -4.4 -1.6 4.4 -1.6z" fill="#fde68a" />}
        </svg>
      ))}
    </span>
  );
}

/** The still drawing: snow, branch, shavings, churchkhelas, oranges, berries. */
function Tree() {
  const id = useId().replace(/:/g, "");
  const tiers = TIERS.map(tierShapes);
  return (
    <svg viewBox="0 0 200 290" className="block w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}shaving`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d9c7a1" />
          <stop offset="0.3" stopColor="#f7eedb" />
          <stop offset="0.55" stopColor="#fffdf6" />
          <stop offset="1" stopColor="#cdb98f" />
        </linearGradient>
        <linearGradient id={`${id}wood`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6b4423" />
          <stop offset="0.5" stopColor="#a0703f" />
          <stop offset="1" stopColor="#5a3818" />
        </linearGradient>
      </defs>

      {/* snow on the ground */}
      <ellipse cx="100" cy="276" rx="86" ry="10" fill="#fff" opacity="0.9" />
      <ellipse cx="100" cy="274" rx="60" ry="6" fill="#e0f2fe" opacity="0.6" />

      {/* the branch: a handle below and a tip on top */}
      <rect x="94" y="232" width="12" height="44" rx="4" fill={`url(#${id}wood)`} />
      <rect x="96.5" y="10" width="7" height="30" rx="3" fill={`url(#${id}wood)`} />
      <ellipse cx="100" cy="10.5" rx="3.5" ry="1.6" fill="#c9a37a" />

      {/* the shavings, bottom tier first so each upper tier hangs over the one below */}
      {[...tiers].reverse().map((tier, i) => (
        <g key={i}>
          <path d={tier.body} fill={`url(#${id}shaving)`} stroke="#c8b386" strokeWidth="0.8" strokeLinejoin="round" />
          <g fill="none" stroke="#bba377" strokeWidth="0.75" strokeLinecap="round" opacity="0.75">
            {tier.strands.map((d, s) => (
              <path key={s} d={d} />
            ))}
          </g>
          {/* every strand ends in a little curl */}
          <g fill="none" stroke="#b39b6c" strokeWidth="0.9" strokeLinecap="round">
            {tier.curls.map((c, s) => (
              <path key={s} d={`M${c.x.toFixed(1)} ${(c.y - 2).toFixed(1)} c-2.4 1.2 -1.6 4.4 0.8 4.2 c1.8 -0.2 2 -2.4 0.6 -2.8`} />
            ))}
          </g>
        </g>
      ))}

      {/* two churchkhelas hanging from the sides */}
      {[
        { x: 52, y: 150, len: 6, colour: "#7f1d1d" },
        { x: 150, y: 120, len: 5, colour: "#92400e" },
      ].map((c) => (
        <g key={c.x}>
          <path d={`M${c.x} ${c.y - 14}V${c.y}`} stroke="#8b6b4a" strokeWidth="0.8" />
          {Array.from({ length: c.len }, (_, k) => (
            <ellipse key={k} cx={c.x + (k % 2 ? 0.8 : -0.8)} cy={c.y + 4 + k * 6.2} rx="4.2" ry="4" fill={c.colour} />
          ))}
          <ellipse cx={c.x - 1.4} cy={c.y + 10} rx="1" ry={c.len * 2.2} fill="#fff" opacity="0.18" />
        </g>
      ))}

      {/* dried orange slices */}
      {[
        [78, 100],
        [130, 186],
        [86, 236],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <circle r="7.5" fill="#f59e0b" stroke="#b45309" strokeWidth="1" />
          <circle r="5.6" fill="#fdba74" />
          {[0, 45, 90, 135].map((a) => (
            <path key={a} d="M0 -5.4V5.4" stroke="#f59e0b" strokeWidth="0.8" transform={`rotate(${a})`} />
          ))}
        </g>
      ))}

      {/* clusters of red berries */}
      {[
        [112, 58],
        [66, 164],
        [118, 124],
        [146, 212],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          {[
            [0, 0],
            [5, 1.5],
            [2, 5],
          ].map(([dx, dy]) => (
            <g key={`${dx}-${dy}`}>
              <circle cx={x + dx} cy={y + dy} r="3.1" fill="#be123c" />
              <circle cx={x + dx - 0.9} cy={y + dy - 0.9} r="0.9" fill="#fff" opacity="0.7" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}
