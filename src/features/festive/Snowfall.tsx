"use client";

import type { CSSProperties } from "react";

/**
 * A light, calm snowfall: a few soft flakes drifting down over the page. Clicks go straight
 * through it (pointer-events: none).
 *
 * Every flake is a small element with ONE CSS animation of `transform` (festive.css,
 * `festive-fall`). The browser hands such animations to the graphics card ("compositor"), so they
 * stay smooth at the screen's own speed (60 / 120 Hz) even while the page is still loading or busy,
 * and they cost the processor nothing. (The first version drew a <canvas> with JavaScript: it
 * stuttered on reload, while the page's own scripts were starting.)
 *
 * Positions and speeds come from a fixed formula, not Math.random(), so every visit looks the same.
 */

/** Few flakes on purpose: decoration, not a blizzard. Phones get every other one (festive.css). */
const FULL = 26;
const LIGHT = 12;

/** A repeatable "random" number between 0 and 1. */
function wobble(n: number) {
  const x = Math.sin(n * 12.9898 + 4.1) * 43758.5453;
  return x - Math.floor(x);
}

/** @param light fewer flakes (pages where teachers work, like My tests). */
export function Snowfall({ light = false }: { light?: boolean }) {
  const count = light ? LIGHT : FULL;
  return (
    <div aria-hidden="true" data-festive-snow="" className="festive-snow pointer-events-none fixed inset-0 z-40 overflow-hidden print:hidden">
      {Array.from({ length: count }, (_, i) => {
        const size = 3 + wobble(i) * 4; // 3–7 px
        const crystal = i % 6 === 0; // now and then a real ❄
        const duration = 16 + wobble(i + 40) * 14; // 16–30 s from top to bottom: slow and calm
        const style = {
          left: `${((i + wobble(i + 80) * 0.8) / count) * 100}%`,
          width: crystal ? undefined : size,
          height: crystal ? undefined : size,
          fontSize: crystal ? 8 + size * 1.4 : undefined,
          opacity: 0.35 + wobble(i + 120) * 0.4,
          animationDuration: `${duration}s`,
          animationDelay: `${-wobble(i + 160) * duration}s`, // already spread over the screen at the start
          "--sway": `${(wobble(i + 200) - 0.5) * 80}px`,
        } as CSSProperties;
        return crystal ? (
          <span key={i} className="festive-flake festive-flake-crystal" style={style}>
            ❄
          </span>
        ) : (
          <span key={i} className="festive-flake festive-flake-dot" style={style} />
        );
      })}
    </div>
  );
}
