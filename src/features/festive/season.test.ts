import { describe, expect, it } from "vitest";
import { festiveOnPage, festiveState, inFestiveSeason } from "./season";

describe("inFestiveSeason", () => {
  it("runs from 1 December to the Old New Year (14 January)", () => {
    expect(inFestiveSeason(new Date(2026, 10, 30))).toBe(false);
    expect(inFestiveSeason(new Date(2026, 11, 1))).toBe(true);
    expect(inFestiveSeason(new Date(2026, 11, 31, 23, 59))).toBe(true);
    expect(inFestiveSeason(new Date(2027, 0, 7))).toBe(true);
    expect(inFestiveSeason(new Date(2027, 0, 14, 23, 0))).toBe(true);
    expect(inFestiveSeason(new Date(2027, 0, 15))).toBe(false);
    expect(inFestiveSeason(new Date(2027, 6, 1))).toBe(false);
  });
});

describe("festiveState", () => {
  const december = new Date(2026, 11, 20);
  const june = new Date(2027, 5, 1);

  it("is on for everyone in the season, off the rest of the year", () => {
    expect(festiveState(december, false, false, "auto")).toBe("on");
    expect(festiveState(june, false, false, "auto")).toBe("off-season");
  });

  it("stays off for browser tests and video recorders unless they ask", () => {
    expect(festiveState(december, true, false, "auto")).toBe("off");
    expect(festiveState(december, true, true, "auto")).toBe("on");
    expect(festiveState(june, true, true, "auto")).toBe("off-season");
  });

  it("can be forced on or off for the whole site", () => {
    expect(festiveState(june, false, false, "on")).toBe("on");
    expect(festiveState(december, false, false, "off")).toBe("off-season");
  });
});

describe("festiveOnPage", () => {
  it("keeps the editor and the paper quiet", () => {
    expect(festiveOnPage("/editor/abc")).toEqual({ garland: false, snow: "none" });
    expect(festiveOnPage("/print/sample-math")).toEqual({ garland: false, snow: "none" });
  });

  it("snows on the front pages, garland elsewhere", () => {
    expect(festiveOnPage("/")).toEqual({ garland: true, snow: "full" });
    expect(festiveOnPage("/tests")).toEqual({ garland: true, snow: "light" });
    expect(festiveOnPage("/settings")).toEqual({ garland: true, snow: "none" });
  });
});
