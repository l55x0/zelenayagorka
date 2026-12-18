export function normalizeLightboxIndex(index: number, length: number): number {
  if (length <= 0) {
    return -1;
  }

  return ((Math.trunc(index) % length) + length) % length;
}

export function getNextLightboxIndex(
  currentIndex: number,
  direction: -1 | 1,
  length: number,
): number {
  return normalizeLightboxIndex(currentIndex + direction, length);
}

export function getLightboxSwipeDirection(distance: number): -1 | 0 | 1 {
  if (Math.abs(distance) < 50) {
    return 0;
  }

  return distance > 0 ? -1 : 1;
}
