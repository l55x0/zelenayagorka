import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("assetPath", () => {
  it("keeps root-relative assets on a root deployment", async () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", "");
    vi.resetModules();
    const { assetPath } = await import("@/lib/assets");

    expect(assetPath("/images/brand/favicon-32.png")).toBe("/images/brand/favicon-32.png");
  });

  it("adds the Pages repository base path to public assets", async () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", "/demo-site");
    vi.resetModules();
    const { assetPath } = await import("@/lib/assets");

    expect(assetPath("/images/brand/favicon-32.png")).toBe(
      "/demo-site/images/brand/favicon-32.png",
    );
  });
});
