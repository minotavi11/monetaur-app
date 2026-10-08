export function qidFromUrl(url: string): string {
  return url.split("/").pop() ?? "";
}

export function emptyToNull(value?: string): string | null {
  return value ? value : null;
}

export function normalizeImageUrl(url: string) {
  return url.replace("http://", "https://").split("?")[0];
}

export function yearFromIso(value?: string): number | null {
  if (!value) return null;
  const match = value.match(/^([+-]?\d+)-/);
  if (!match) return null;
  const year = parseInt(match[1], 10);
  return isNaN(year) ? null : year;
}
