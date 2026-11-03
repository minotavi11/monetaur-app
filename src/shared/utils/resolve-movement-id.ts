import { getArtistById } from "@/shared/data/artists";
import { CURATED_MOVEMENT_IDS } from "@/shared/data/movements";
import {
  type ArtworkDetail,
  type ArtworkListItem,
} from "@/shared/schemas/artwork";

export function resolveMovementId(
  artwork: ArtworkListItem | ArtworkDetail,
  contextMovementId?: string | null,
): string | null {
  if ("movementIds" in artwork) {
    const curated = artwork.movementIds.find((id) =>
      CURATED_MOVEMENT_IDS.has(id),
    );

    if (curated) {
      return curated;
    }
  }

  if (contextMovementId) {
    return contextMovementId;
  }
  if (artwork.artistId) {
    const artist = getArtistById(artwork.artistId);
    if (artist) return artist.movementId;
  }
  return null;
}
