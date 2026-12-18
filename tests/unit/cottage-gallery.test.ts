import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { cottages } from "@/lib/data/cottages";
import type { GalleryCategory } from "@/types";

const requiredCategories: GalleryCategory[] = ["entrance", "bbq", "floor-1", "floor-2"];

function assetExists(src: string): boolean {
  return existsSync(path.join(process.cwd(), "public", src.replace(/^\//, "")));
}

describe("cottage gallery data", () => {
  it.each(cottages)("$name has a hero image and every required gallery category", (cottage) => {
    expect(cottage.images.hero).not.toBeNull();
    expect(assetExists(cottage.images.hero ?? "")).toBe(true);

    for (const category of requiredCategories) {
      expect(cottage.images.gallery.some((image) => image.category === category)).toBe(true);
    }
  });

  it.each(cottages)("$name references existing, described gallery assets", (cottage) => {
    for (const image of cottage.images.gallery) {
      expect(image.alt.length).toBeGreaterThan(0);
      expect(assetExists(image.src)).toBe(true);
    }
  });
});
