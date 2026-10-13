const MIN_PREFIX = 2;

function words(text: string): string[] {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

export function searchTokens(title: string, artist: string): string[] {
  const tokens = new Set<string>();
  for (const word of words(`${title} ${artist}`)) {
    for (let end = MIN_PREFIX; end <= word.length; end++) {
      tokens.add(word.slice(0, end));
    }
  }
  return [...tokens];
}

export function searchToken(input: string): string {
  return words(input)[0] ?? "";
}
