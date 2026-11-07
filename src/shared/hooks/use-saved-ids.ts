import { getMovementById } from "@/shared/data/movements";
import { useAppToast } from "@/shared/hooks/use-app-toast";
import * as savedStore from "@/shared/mocks/saved-store";
import { type ArtworkListItem } from "@/shared/schemas/artwork";
import { type SavedArtwork } from "@/shared/schemas/user";
import { resolveMovementId } from "@/shared/utils/resolve-movement-id";
import { searchTokens } from "@/shared/utils/search-tokens";
import { Timestamp } from "firebase/firestore";
import { useSyncExternalStore } from "react";

export function useSavedIds() {
  const toast = useAppToast();
  const saved = useSyncExternalStore(
    savedStore.subscribe,
    savedStore.getSnapshot,
  );
  const savedIds = new Set(saved.keys());
  const isSaved = (id: string) => savedIds.has(id);
  const unsave = async (id: string) => {
    try {
      await savedStore.removeSaved(id);
      toast.removed();
    } catch {
      toast.failed();
    }
  };
  const save = async (
    artwork: ArtworkListItem,
    dimensions: { width: number; height: number },
    movementContext?: string,
  ) => {
    const movementId = resolveMovementId(artwork, movementContext);
    const movementName = movementId
      ? (getMovementById(movementId)?.name ?? null)
      : null;
    const snapshot: SavedArtwork = {
      artworkId: artwork.id,
      artistId: artwork.artistId,
      year: artwork.year,
      imageUrl: artwork.imageUrl,
      movementId,
      title: artwork.title,
      artistName: artwork.artistName,
      movementName,
      imageWidth: dimensions.width,
      imageHeight: dimensions.height,
      searchTokens: searchTokens(artwork.title, artwork.artistName ?? ""),
      savedAt: Timestamp.now(),
    };
    try {
      await savedStore.addSaved(snapshot);
      toast.saved();
    } catch {
      toast.failed();
    }
  };
  return { savedIds, isSaved, unsave, save };
}
