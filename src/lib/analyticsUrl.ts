/**
 * Cleans a page address before Vercel Web Analytics counts it (see components/SiteAnalytics.tsx).
 * Pure, so it can be tested without a browser.
 *
 * - `/shared/<token>`: the token IS the key to a shared test (anyone holding it can open it), so it
 *   is replaced by "…" — the statistics only learn that a shared link was opened.
 * - Everything after "?" or "#" is dropped (password-reset codes, payment order ids, …), except
 *   the `utm_*` tags that tell where a visitor came from (e.g. ?utm_source=facebook).
 */
export function cleanAnalyticsUrl(url: string): string {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return url;
  }
  const path = parsed.pathname.replace(/^\/shared\/[^/]+/, "/shared/…");
  const kept = new URLSearchParams();
  for (const [key, value] of parsed.searchParams) {
    if (key.startsWith("utm_")) kept.append(key, value);
  }
  const query = kept.toString();
  return `${parsed.origin}${path}${query ? `?${query}` : ""}`;
}
