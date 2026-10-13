import { ARTISTS } from "@/shared/data/artists";
import { type CuratedArtist } from "@/shared/schemas/curated";

const DAY_MS = 86_400_000;

export function artistOfTheDay(date: Date = new Date()): CuratedArtist {
  const dayIndex = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY_MS,
  );
  return ARTISTS[dayIndex % ARTISTS.length];
}
