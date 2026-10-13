export type ImageWidth = 120 | 400 | 800 | 1200;

export function imageUrl(raw: string, width: ImageWidth): string {
  const url = raw.replace(/^http:\/\//, "https://");
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}width=${width}`;
}
