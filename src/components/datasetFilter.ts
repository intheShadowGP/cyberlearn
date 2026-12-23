/** Lignes contenant tous les mots saisis (sans tenir compte de la casse). */
export function filterLines(lines: readonly string[], query: string): string[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [...lines];
  return lines.filter((l) => {
    const low = l.toLowerCase();
    return words.every((w) => low.includes(w));
  });
}
