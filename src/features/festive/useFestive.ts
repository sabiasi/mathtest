"use client";

import { useSyncExternalStore } from "react";
import { FESTIVE_STORAGE_KEY, festiveState, type FestiveState } from "./season";

/**
 * Are the holiday decorations on? Decided by the computer's date (and, for automated browsers
 * only, FESTIVE_STORAGE_KEY). useSyncExternalStore: the server (and the first paint in the browser)
 * says "off-season", then the browser switches to the real answer — no hydration mismatch, and the
 * clock is never read while Next.js pre-builds a page.
 */
function askedFor(): boolean {
  try {
    return window.localStorage.getItem(FESTIVE_STORAGE_KEY) === "on";
  } catch {
    return false; // storage blocked
  }
}

/** Nothing changes while the page is open (the season is checked again on the next visit). */
const subscribe = () => () => {};
const getSnapshot = (): FestiveState => festiveState(new Date(), navigator.webdriver === true, askedFor());
const getServerSnapshot = (): FestiveState => "off-season";

export function useFestive(): FestiveState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
