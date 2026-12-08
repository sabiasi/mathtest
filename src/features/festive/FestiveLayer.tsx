"use client";

import { usePathname } from "next/navigation";
import { festiveOnPage } from "./season";
import { Snowfall } from "./Snowfall";
import { useFestive } from "./useFestive";
import "./festive.css";

/** Falling snow on the front pages in the holiday season (layout.tsx; needs <Suspense>). */
export function FestiveLayer() {
  const state = useFestive();
  const pathname = usePathname();
  const snow = festiveOnPage(pathname).snow;
  if (state !== "on" || snow === "none") return null;
  return <Snowfall light={snow === "light"} />;
}
