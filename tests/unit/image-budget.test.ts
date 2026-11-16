import { readdirSync, statSync } from "node:fs";
import { extname, join } from "node:path";
import { describe, expect, it } from "vitest";

const IMAGE_ROOT = join(process.cwd(), "public", "images");
const MAX_IMAGE_BYTES = 500_000;
const IMAGE_EXTENSIONS = new Set([".avif", ".jpeg", ".jpg", ".png", ".svg", ".webp"]);

function getImageFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const filePath = join(directory, entry.name);

    if (entry.isDirectory()) {
      return getImageFiles(filePath);
    }

    return entry.name === ".DS_Store" || !IMAGE_EXTENSIONS.has(extname(entry.name).toLowerCase())
      ? []
      : [filePath];
  });
}

describe("runtime image budget", () => {
  it("keeps every public image at or below 500,000 bytes", () => {
    const oversized = getImageFiles(IMAGE_ROOT)
      .map((filePath) => ({ filePath, bytes: statSync(filePath).size }))
      .filter(({ bytes }) => bytes > MAX_IMAGE_BYTES);

    expect(oversized).toEqual([]);
  });
});
