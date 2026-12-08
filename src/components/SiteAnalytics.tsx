"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";
import { cleanAnalyticsUrl } from "@/lib/analyticsUrl";

/**
 * Vercel Web Analytics: counts visitors and page views (dashboard → project → Analytics).
 * No cookies. It only sends data on the real Vercel site; on `npm run dev` it does nothing.
 * Robots driven by our own tools (Playwright tests, video recorders: `navigator.webdriver`)
 * are not counted, and secret parts of addresses are removed first (`cleanAnalyticsUrl`).
 */
function beforeSend(event: BeforeSendEvent): BeforeSendEvent | null {
  if (typeof navigator !== "undefined" && navigator.webdriver) return null;
  return { ...event, url: cleanAnalyticsUrl(event.url) };
}

export function SiteAnalytics() {
  return <Analytics beforeSend={beforeSend} />;
}
