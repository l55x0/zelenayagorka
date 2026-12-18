import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { services } from "@/lib/data/services";

function assetExists(src: string): boolean {
  return existsSync(path.join(process.cwd(), "public", src.replace(/^\//, "")));
}

describe("service gallery data", () => {
  it("contains all six services in the approved order", () => {
    expect(services.map(({ slug }) => slug)).toEqual([
      "banya-1",
      "banya-2",
      "chan",
      "besedka",
      "palatka",
      "sup-board",
    ]);
  });

  it.each(services)("$name has existing, described photos", (service) => {
    expect(service.images.hero).not.toBeNull();
    expect(assetExists(service.images.hero ?? "")).toBe(true);
    expect(service.images.gallery.length).toBeGreaterThan(0);

    const images = [
      { src: service.images.hero ?? "", alt: `${service.name}: hero` },
      ...service.images.gallery,
    ];
    expect(new Set(images.map(({ src }) => src)).size).toBe(images.length);

    for (const image of images) {
      expect(image.alt.length).toBeGreaterThan(0);
      expect(assetExists(image.src)).toBe(true);
    }
  });
});
