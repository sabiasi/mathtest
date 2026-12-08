import { describe, expect, it } from "vitest";
import { cleanAnalyticsUrl } from "./analyticsUrl";

describe("cleanAnalyticsUrl", () => {
  it("hides the secret token of a shared link", () => {
    expect(cleanAnalyticsUrl("https://rapido.ge/shared/abc123def456")).toBe("https://rapido.ge/shared/…");
  });

  it("drops query strings and hashes", () => {
    expect(cleanAnalyticsUrl("https://rapido.ge/reset-password?code=secret#access_token=x")).toBe("https://rapido.ge/reset-password");
    expect(cleanAnalyticsUrl("https://rapido.ge/billing/success?order=mt-c-1")).toBe("https://rapido.ge/billing/success");
  });

  it("keeps utm tags", () => {
    expect(cleanAnalyticsUrl("https://rapido.ge/?utm_source=facebook&ref=x&utm_campaign=winter")).toBe(
      "https://rapido.ge/?utm_source=facebook&utm_campaign=winter",
    );
  });

  it("leaves ordinary pages alone", () => {
    expect(cleanAnalyticsUrl("https://rapido.ge/tests")).toBe("https://rapido.ge/tests");
    expect(cleanAnalyticsUrl("https://rapido.ge/")).toBe("https://rapido.ge/");
  });
});
