import { describe, expect, it } from "vitest";
import { verifyOriginHeaders } from "@/lib/security";

const SITE_URL = "https://zelenayagorka.pro";

function headers(init: Record<string, string>): Headers {
  return new Headers(init);
}

describe("security", () => {
  it("allows same origin via Origin", () => {
    expect(
      verifyOriginHeaders(
        headers({
          origin: SITE_URL,
        }),
        SITE_URL,
      ),
    ).toBe(true);
  });

  it("normalizes default HTTPS port in Origin", () => {
    expect(
      verifyOriginHeaders(
        headers({
          origin: "https://zelenayagorka.pro:443",
        }),
        SITE_URL,
      ),
    ).toBe(true);
  });

  it("rejects evil domain", () => {
    expect(
      verifyOriginHeaders(
        headers({
          origin: "https://evil.example",
        }),
        SITE_URL,
      ),
    ).toBe(false);
  });

  it("uses Sec-Fetch-Site when present", () => {
    expect(
      verifyOriginHeaders(
        headers({
          "sec-fetch-site": "same-origin",
          origin: "https://evil.example",
        }),
        SITE_URL,
      ),
    ).toBe(true);

    expect(
      verifyOriginHeaders(
        headers({
          "sec-fetch-site": "cross-site",
          origin: SITE_URL,
        }),
        SITE_URL,
      ),
    ).toBe(false);
  });

  it("falls back to Referer when Origin is absent", () => {
    expect(
      verifyOriginHeaders(
        headers({
          referer: `${SITE_URL}/booking`,
        }),
        SITE_URL,
      ),
    ).toBe(true);

    expect(
      verifyOriginHeaders(
        headers({
          referer: "https://evil.example/booking",
        }),
        SITE_URL,
      ),
    ).toBe(false);
  });

  it("blocks when no origin headers are present", () => {
    expect(verifyOriginHeaders(headers({}), SITE_URL)).toBe(false);
  });

  it("blocks invalid site URL", () => {
    expect(
      verifyOriginHeaders(
        headers({
          origin: SITE_URL,
        }),
        "not-a-url",
      ),
    ).toBe(false);
  });

  it("blocks invalid Origin URL", () => {
    expect(
      verifyOriginHeaders(
        headers({
          origin: "not-a-url",
        }),
        SITE_URL,
      ),
    ).toBe(false);
  });
});
