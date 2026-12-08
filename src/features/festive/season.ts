/**
 * Holiday decorations (snow, a garland of lights under the header, a Santa hat on the logo,
 * baubles and a chichilaki on the landing page). Pure rules only — no React here.
 *
 * They switch themselves on from 1 December to 14 January: Georgians celebrate New Year
 * (1 Jan), Christmas (7 Jan, Orthodox) and the "Old New Year" (ძველით ახალი წელი, 14 Jan).
 * Everyone sees them in that season; there is no switch for visitors (the owner's choice).
 */

/** "auto" = only in the season; "on" / "off" = always / never (e.g. to look at them in July). */
export type FestiveMode = "auto" | "on" | "off";
export const FESTIVE_MODE: FestiveMode = "auto";

/**
 * For automated browsers only: localStorage "on" here shows the decorations to a browser test or a
 * screenshot script (they get none otherwise). Anything else stored here (e.g. "off", left over from
 * the old snowflake button) is ignored.
 */
export const FESTIVE_STORAGE_KEY = "mathtest:festive:v1";

/** What the page shows: not the season / decorations on / off (automated browsers). */
export type FestiveState = "off-season" | "on" | "off";

/** 1 December – 14 January (the computer's own date). */
export function inFestiveSeason(date: Date): boolean {
  const month = date.getMonth(); // 0 = January, 11 = December
  return month === 11 || (month === 0 && date.getDate() <= 14);
}

/**
 * @param automated true in browser tests and the video recorders (navigator.webdriver): they get
 *   no decorations unless `askedFor` (FESTIVE_STORAGE_KEY = "on"), so screenshots and tutorial
 *   videos stay the same all year.
 */
export function festiveState(date: Date, automated: boolean, askedFor: boolean, mode: FestiveMode = FESTIVE_MODE): FestiveState {
  if (mode === "off") return "off-season";
  if (mode === "auto" && !inFestiveSeason(date)) return "off-season";
  return automated && !askedFor ? "off" : "on";
}

/** Pages that get no decorations at all: work happens there (editor) or paper is shown (print). */
const QUIET_PREFIXES = ["/editor", "/print", "/shared", "/checkout", "/billing", "/admin"];
/** Pages with plenty of snow (the landing page), and pages with a light snowfall (the rest get only the garland and the hat). */
const FULL_SNOW = ["/", "/about"];
const LIGHT_SNOW = ["/tests", "/pricing", "/signin", "/signup", "/templates"];

export type Snow = "full" | "light" | "none";

export function festiveOnPage(pathname: string): { garland: boolean; snow: Snow } {
  const quiet = QUIET_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  if (quiet) return { garland: false, snow: "none" };
  return { garland: true, snow: FULL_SNOW.includes(pathname) ? "full" : LIGHT_SNOW.includes(pathname) ? "light" : "none" };
}
