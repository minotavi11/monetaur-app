import { CURATED_MOVEMENT_IDS } from "@/shared/data/movements";
import { MOCK_MODE, mockDelay, mockFail } from "@/shared/mocks/config";
import {
  makeWorks,
  SAMPLE_WORKS,
  SOURCE_IDS,
} from "@/shared/mocks/fixtures/artworks";
import { DETAIL_ROWS } from "@/shared/mocks/fixtures/details";
import { SEARCH_ARTIST_ROWS } from "@/shared/mocks/fixtures/search";
import {
  type ArtistResult,
  type ArtworkDetail,
  type ArtworkListItem,
} from "@/shared/schemas/artwork";
import {
  DetailRowSchema,
  mergeDetailRows,
  parseRows,
  SearchArtistRowSchema,
} from "@/shared/schemas/sparql";
const PAGE_SIZE = 20;
export async function getArtistWorks({
  artistId,
  page,
}: {
  artistId: string;
  page: number;
}): Promise<{ items: ArtworkListItem[]; hasMore: boolean }> {
  // TODO: wire to Wikidata (B7-02)

  await mockDelay();
  mockFail();

  if (MOCK_MODE === "empty") {
    return { items: [], hasMore: false };
  }
  const all = makeWorks(artistId, 45);
  const start = page * PAGE_SIZE;
  const items = all.slice(start, start + PAGE_SIZE);
  const hasMore = start + PAGE_SIZE < all.length;
  return { items, hasMore };
}

export async function getMovementWorks({
  movementId,
  page,
}: {
  movementId: string;
  page: number;
}): Promise<{ items: ArtworkListItem[]; hasMore: boolean }> {
  // TODO: wire to Wikidata (B7-02)
  await mockDelay();
  mockFail();

  if (MOCK_MODE === "empty") {
    return { items: [], hasMore: false };
  }
  const all = makeWorks(movementId, 45);
  const start = page * PAGE_SIZE;
  const items = all.slice(start, start + PAGE_SIZE);
  const hasMore = start + PAGE_SIZE < all.length;
  return { items, hasMore };
}

export async function getArtwork(id: string): Promise<ArtworkDetail> {
  // TODO: wire to Wikidata (B7-03)
  await mockDelay();
  mockFail();

  const rows = DETAIL_ROWS[SOURCE_IDS.get(id) ?? id] ?? [];
  const detail = mergeDetailRows(id, parseRows(DetailRowSchema, rows));

  if (!detail) throw new Error("Artwork not found");

  const movementIds = detail.movementIds.filter((movementId) =>
    CURATED_MOVEMENT_IDS.has(movementId),
  );
  return { ...detail, movementIds };
}

export async function searchAll(
  query: string,
): Promise<{ artists: ArtistResult[]; artworks: ArtworkListItem[] }> {
  // TODO: wire to Wikidata (B7-04)
  await mockDelay();
  mockFail();

  if (MOCK_MODE === "empty") {
    return { artists: [], artworks: [] };
  }
  const q = query.trim().toLowerCase();
  const artists = parseRows(SearchArtistRowSchema, SEARCH_ARTIST_ROWS[q] ?? []);
  const artworks = SAMPLE_WORKS.filter((work) =>
    work.title.toLowerCase().includes(q),
  );
  return { artists, artworks };
}
