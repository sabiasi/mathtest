"use client";

import { useId, useRef, useState, type CSSProperties } from "react";
import { usePauseOffscreen } from "./usePauseOffscreen";

/**
 * Christmas baubles hanging from the top of the landing page, at both sides of the headline
 * (wide screens only, so they never cover text). They sway softly; touching one makes it jingle.
 */

type Kind = "ball" | "star";
type Shade = { light: string; mid: string; dark: string };
type Pattern = "zigzag" | "dots" | "band" | "flake";

const RED: Shade = { light: "#fecaca", mid: "#dc2626", dark: "#7f1d1d" };
const GOLD: Shade = { light: "#fef9c3", mid: "#eab308", dark: "#854d0e" };
const INDIGO: Shade = { light: "#c7d2fe", mid: "#6366f1", dark: "#312e81" };
const GREEN: Shade = { light: "#bbf7d0", mid: "#16a34a", dark: "#14532d" };
const ICE: Shade = { light: "#f0f9ff", mid: "#7dd3fc", dark: "#1e40af" };

type Hanging = { side: "left" | "right"; at: string; length: number; size: number; kind: Kind; shade: Shade; pattern: Pattern; delay: number };

const BAUBLES: Hanging[] = [
  { side: "left", at: "3%", length: 96, size: 46, kind: "ball", shade: RED, pattern: "zigzag", delay: 0 },
  { side: "left", at: "8.5%", length: 190, size: 38, kind: "ball", shade: GOLD, pattern: "dots", delay: -1.1 },
  { side: "left", at: "13.5%", length: 58, size: 40, kind: "star", shade: GOLD, pattern: "band", delay: -2.3 },
  { side: "right", at: "13.5%", length: 150, size: 40, kind: "ball", shade: INDIGO, pattern: "flake", delay: -0.6 },
  { side: "right", at: "8.5%", length: 70, size: 44, kind: "ball", shade: GREEN, pattern: "band", delay: -1.7 },
  { side: "right", at: "3%", length: 210, size: 36, kind: "ball", shade: ICE, pattern: "zigzag", delay: -2.9 },
];

export function Baubles() {
  const ref = useRef<HTMLDivElement>(null);
  usePauseOffscreen(ref); // no swinging while scrolled away
  return (
    <div ref={ref} aria-hidden="true" data-festive-baubles="" className="festive-fade-in pointer-events-none absolute inset-x-0 top-0 z-10 h-72 max-xl:hidden print:hidden">
      {BAUBLES.map((b, i) => (
        <Bauble key={i} {...b} />
      ))}
    </div>
  );
}

function Bauble({ side, at, length, size, kind, shade, pattern, delay }: Hanging) {
  // Touching it starts a jingle; another touch during the jingle changes nothing.
  const [jingling, setJingling] = useState(false);
  const jingle = () => setJingling(true);
  const style: CSSProperties = { [side]: at, animationDelay: `${delay}s`, animationDuration: `${4.2 + (length % 5) * 0.4}s` };
  return (
    <div className={side === "right" ? "festive-swing festive-swing-right absolute top-0" : "festive-swing absolute top-0"} style={style}>
      {/* The whole thing (string + bauble) swings from the top. */}
      <div
        className={jingling ? "festive-jingle flex flex-col items-center" : "flex flex-col items-center"}
        onAnimationEnd={(e) => e.animationName === "festive-jingle" && setJingling(false)}
      >
        <span className="block w-px" style={{ height: length, background: "var(--bauble-string)" }} />
        <span
          className="pointer-events-auto -mt-px block cursor-pointer"
          onPointerEnter={jingle}
          onClick={jingle}
          style={{ width: size }}
        >
          {kind === "star" ? <StarOrnament shade={shade} /> : <Ball shade={shade} pattern={pattern} />}
        </span>
      </div>
    </div>
  );
}

function Ball({ shade, pattern }: { shade: Shade; pattern: Pattern }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 60 70" className="block w-full overflow-visible drop-shadow-[0_8px_10px_rgb(0_0_0/0.18)]">
      <defs>
        <radialGradient id={`${id}g`} cx="0.36" cy="0.32" r="0.75">
          <stop offset="0" stopColor={shade.light} />
          <stop offset="0.45" stopColor={shade.mid} />
          <stop offset="1" stopColor={shade.dark} />
        </radialGradient>
        <clipPath id={`${id}c`}>
          <circle cx="30" cy="42" r="26" />
        </clipPath>
      </defs>
      {/* the little loop and the metal cap */}
      <circle cx="30" cy="3.5" r="3" fill="none" stroke="#a16207" strokeWidth="1.4" />
      <rect x="23" y="6" width="14" height="10" rx="2" fill="#d4a017" />
      <rect x="23" y="6" width="14" height="3" rx="1.5" fill="#fde68a" opacity="0.8" />
      <circle cx="30" cy="42" r="26" fill={`url(#${id}g)`} />
      <g clipPath={`url(#${id}c)`} fill="none" stroke="#fff" strokeOpacity="0.85" strokeLinecap="round" strokeLinejoin="round">
        {pattern === "zigzag" && (
          <>
            <path d="M2 40 l6 -6 6 6 6 -6 6 6 6 -6 6 6 6 -6 6 6 6 -6" strokeWidth="2.2" />
            <path d="M2 48 l6 -6 6 6 6 -6 6 6 6 -6 6 6 6 -6 6 6 6 -6" strokeWidth="1.2" strokeOpacity="0.55" />
          </>
        )}
        {pattern === "band" && (
          <>
            <rect x="0" y="36" width="60" height="9" fill="#fff" fillOpacity="0.22" stroke="none" />
            <path d="M0 36h60M0 45h60" strokeWidth="1.3" />
            {[8, 18, 28, 38, 48].map((x) => (
              <circle key={x} cx={x + 2} cy="40.5" r="1.8" fill="#fff" stroke="none" />
            ))}
          </>
        )}
        {pattern === "dots" &&
          [
            [18, 30],
            [34, 26],
            [44, 38],
            [26, 44],
            [14, 52],
            [38, 54],
            [48, 50],
            [30, 62],
          ].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2" fill="#fff" fillOpacity="0.8" stroke="none" />)}
        {pattern === "flake" && (
          <g transform="translate(30 44)" strokeWidth="1.8">
            {[0, 60, 120].map((a) => (
              <path key={a} transform={`rotate(${a})`} d="M0 -12V12M0 -7l-3.5 -3.5M0 -7l3.5 -3.5M0 7l-3.5 3.5M0 7l3.5 3.5" />
            ))}
          </g>
        )}
      </g>
      {/* the shine */}
      <ellipse cx="20" cy="30" rx="6" ry="9" fill="#fff" opacity="0.35" transform="rotate(-30 20 30)" />
      <circle cx="17" cy="26" r="2.2" fill="#fff" opacity="0.7" />
    </svg>
  );
}

function StarOrnament({ shade }: { shade: Shade }) {
  const id = useId().replace(/:/g, "");
  // A five-pointed star: points every 72°, inner corners halfway between.
  const points = Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 === 0 ? 27 : 12;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    return `${(30 + r * Math.cos(a)).toFixed(1)},${(38 + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 60 70" className="block w-full overflow-visible drop-shadow-[0_6px_10px_rgb(234_179_8/0.45)]">
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={shade.light} />
          <stop offset="0.5" stopColor={shade.mid} />
          <stop offset="1" stopColor={shade.dark} />
        </linearGradient>
      </defs>
      <circle cx="30" cy="4" r="3" fill="none" stroke="#a16207" strokeWidth="1.4" />
      <path d="M30 7v5" stroke="#a16207" strokeWidth="1.4" />
      <polygon points={points} fill={`url(#${id}s)`} stroke="#fde68a" strokeWidth="1.2" strokeLinejoin="round" />
      <circle cx="30" cy="38" r="3" fill="#fff" opacity="0.8" />
    </svg>
  );
}
