import { describe, expect, it } from "vitest";

import {
  getLightboxSwipeDirection,
  getNextLightboxIndex,
  normalizeLightboxIndex,
} from "@/lib/lightbox";
import { getActiveTocId } from "@/lib/toc";

describe("table of contents active section selection", () => {
  it("selects the section heading closest to the reading line", () => {
    expect(
      getActiveTocId([
        { id: "arrival", top: -240 },
        { id: "facilities", top: 72 },
        { id: "payment", top: 390 },
      ]),
    ).toBe("facilities");
  });

  it("selects the upcoming section when it is closer to the reading line", () => {
    expect(
      getActiveTocId([
        { id: "arrival", top: 180 },
        { id: "facilities", top: 520 },
      ]),
    ).toBe("arrival");
  });

  it("switches to a visible next section instead of sticking to the previous one", () => {
    expect(
      getActiveTocId(
        [
          { id: "scheme", top: -350 },
          { id: "contact-channels", top: 220 },
        ],
        128,
      ),
    ).toBe("contact-channels");
  });

  it("returns null when there are no sections", () => {
    expect(getActiveTocId([])).toBeNull();
  });
});

describe("lightbox image navigation", () => {
  it("normalizes indices outside the image range", () => {
    expect(normalizeLightboxIndex(5, 3)).toBe(2);
    expect(normalizeLightboxIndex(-1, 3)).toBe(2);
    expect(normalizeLightboxIndex(0, 0)).toBe(-1);
  });

  it("wraps previous and next image navigation", () => {
    expect(getNextLightboxIndex(0, -1, 4)).toBe(3);
    expect(getNextLightboxIndex(3, 1, 4)).toBe(0);
    expect(getNextLightboxIndex(0, 1, 0)).toBe(-1);
  });

  it("accepts swipes from 50px and ignores shorter movements", () => {
    expect(getLightboxSwipeDirection(-50)).toBe(1);
    expect(getLightboxSwipeDirection(50)).toBe(-1);
    expect(getLightboxSwipeDirection(-49)).toBe(0);
    expect(getLightboxSwipeDirection(49)).toBe(0);
  });
});
