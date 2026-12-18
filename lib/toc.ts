export type TocPosition = {
  id: string;
  top: number;
};

/** Pick the section heading closest to the reading line so visible sections don't lag behind. */
export function getActiveTocId(sections: readonly TocPosition[], readingLine = 128): string | null {
  if (sections.length === 0) {
    return null;
  }

  const ordered = [...sections].sort((a, b) => a.top - b.top);
  const first = ordered[0];
  if (!first) {
    return null;
  }

  const nearest = ordered.reduce((closest, section) =>
    Math.abs(section.top - readingLine) <= Math.abs(closest.top - readingLine) ? section : closest,
  );

  return nearest.id;
}
