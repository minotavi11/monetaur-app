export function formatYear(year: number | null): string {
  if (year === null) return "";
  return year < 0 ? `${-year} BCE` : String(year);
}

export function formatLifespan(
  birthYear: number | null,
  deathYear: number | null,
): string {
  if (birthYear !== null && deathYear !== null) {
    return `${formatYear(birthYear)}–${formatYear(deathYear)}`;
  }
  if (birthYear !== null) return `b. ${formatYear(birthYear)}`;
  if (deathYear !== null) return `d. ${formatYear(deathYear)}`;
  return "";
}

export function formatMovementRange(
  startYear: number,
  endYear: number,
  { circa = true }: { circa?: boolean } = {},
): string {
  const range = `${formatYear(startYear)}–${formatYear(endYear)}`;
  return circa ? `c. ${range}` : range;
}
