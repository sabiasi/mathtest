"use client";

import { Gift, MousePointerClick, Snowflake } from "lucide-react";
import { useRef, useState, type CSSProperties } from "react";
import { useT } from "@/i18n/language";
import { Baubles } from "./Baubles";
import { Chichilaki } from "./Chichilaki";
import { useFestive } from "./useFestive";
import { usePauseOffscreen } from "./usePauseOffscreen";

/** Baubles hanging over the landing page's hero (only while the decorations are on). */
export function HeroBaubles() {
  return useFestive() === "on" ? <Baubles /> : null;
}

/** "Merry Christmas and Happy New Year!" above the landing page's headline. */
export function FestiveGreeting() {
  const t = useT();
  const state = useFestive();
  if (state !== "on") return null;
  return (
    <p className="festive-greeting mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold" data-festive-greeting="">
      <Snowflake className="festive-greeting-icon size-4" aria-hidden="true" />
      {t("festive.greeting")}
      <Gift className="festive-greeting-icon size-4" aria-hidden="true" />
    </p>
  );
}

/** Where the night sky's stars sit (% of the card) — fixed, so the server and browser agree. */
const STARS = [
  [6, 14],
  [14, 62],
  [22, 28],
  [31, 80],
  [38, 12],
  [47, 44],
  [55, 20],
  [63, 70],
  [71, 10],
  [78, 38],
  [86, 18],
  [92, 58],
  [96, 30],
  [44, 88],
  [68, 92],
];

/**
 * A night-sky card with a chichilaki and the team's wish to teachers. Clicking the chichilaki
 * shakes it and throws out a handful of sparkles.
 */
export function FestiveWishCard() {
  const t = useT();
  const [shakes, setShakes] = useState(0);
  const ref = useRef<HTMLElement>(null);
  usePauseOffscreen(ref); // the lights rest while the card is scrolled away
  const state = useFestive();
  if (state !== "on") return null;

  return (
    // festive-wish: the browser skips drawing it at all until it is scrolled near (content-visibility).
    <section ref={ref} className="festive-wish mx-auto max-w-6xl px-4 pb-16 sm:px-6" data-festive-wish="">
      <div className="festive-night relative overflow-hidden rounded-3xl px-6 pt-10 pb-0 text-white shadow-[var(--elevation-lg)] sm:px-12">
        {/* The stars sit in three layers; each layer fades as a whole (cheap), not star by star. */}
        {[0, 1, 2].map((group) => (
          <span
            key={group}
            aria-hidden="true"
            className="festive-layer-twinkle absolute inset-0"
            style={{ animationDuration: `${3 + group * 0.8}s`, animationDelay: `${-group * 1.3}s` }}
          >
            {STARS.filter((_, i) => i % 3 === group).map(([x, y]) => (
              <span
                key={`${x}-${y}`}
                className="festive-star absolute rounded-full bg-white"
                style={{ left: `${x}%`, top: `${y}%`, width: group ? 2 : 3, height: group ? 2 : 3 }}
              />
            ))}
          </span>
        ))}
        <div className="relative grid items-end gap-6 md:grid-cols-[13rem_1fr] md:gap-12">
          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={() => setShakes((n) => n + 1)}
              className="relative cursor-pointer rounded-2xl outline-offset-4 focus-visible:outline-2 focus-visible:outline-white"
              aria-label={t("festive.shake")}
              data-festive-chichilaki=""
            >
              <span key={shakes} className={shakes ? "festive-shake block" : "block"}>
                <Chichilaki className="festive-chichilaki-glow w-44 sm:w-52" />
              </span>
              {shakes > 0 && <Sparkles key={`s${shakes}`} />}
            </button>
          </div>
          <div className="pb-10 md:pb-14">
            <p className="festive-eyebrow text-sm font-semibold tracking-wide uppercase">{t("festive.chichilaki")}</p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-balance sm:text-3xl">{t("festive.wishTitle")}</h2>
            <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-white/85">{t("festive.wishText")}</p>
            <p className="mt-4 text-[15px] font-medium text-white/70">{t("festive.wishSign")}</p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm text-white/80 ring-1 ring-white/15">
              <MousePointerClick className="size-4" aria-hidden="true" />
              {t("festive.shake")}
            </p>
          </div>
        </div>
        {/* a snowdrift along the bottom */}
        <svg aria-hidden="true" viewBox="0 0 1200 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-10 w-full">
          <path d="M0 40 C150 10 300 50 450 30 S750 5 900 32 1100 18 1200 28 V60 H0Z" fill="#fff" opacity="0.92" />
          <path d="M0 50 C200 30 380 58 600 42 S1000 30 1200 46 V60 H0Z" fill="#e0f2fe" />
        </svg>
      </div>
    </section>
  );
}

/** Twelve little stars flying out of the chichilaki (CSS animation, festive.css). */
function Sparkles() {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0">
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i / 12) * Math.PI * 2 - Math.PI / 2;
        const distance = 70 + (i % 3) * 22;
        const style = {
          "--dx": `${Math.cos(angle) * distance}px`,
          "--dy": `${Math.sin(angle) * distance}px`,
          animationDelay: `${(i % 4) * 30}ms`,
          color: ["#fde68a", "#fca5a5", "#bbf7d0", "#bae6fd"][i % 4],
        } as CSSProperties;
        return (
          <span key={i} className="festive-burst absolute top-[45%] left-1/2 text-lg leading-none" style={style}>
            ✦
          </span>
        );
      })}
    </span>
  );
}
