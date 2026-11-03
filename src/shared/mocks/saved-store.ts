// TODO: wire to Firestore onSnapshot + writeBatch (B8-02)
import { type SavedArtwork } from "@/shared/schemas/user";
import AsyncStorage from "@react-native-async-storage/async-storage";

const SAVED_KEY = "saved.artworks";

let saved = new Map<string, SavedArtwork>();

const listeners = new Set<() => void>();

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function notify() {
  listeners.forEach((listener) => listener());
}

export function getSnapshot() {
  return saved;
}

export async function addSaved(artwork: SavedArtwork) {
  const next = new Map(saved);
  next.set(artwork.artworkId, artwork);
  saved = next;
  notify();
  await persist();
}

export async function removeSaved(id: string) {
  const next = new Map(saved);
  next.delete(id);
  saved = next;
  notify();
  await persist();
}
async function persist() {
  const list = [...saved.values()].map((artwork) => ({
    ...artwork,
    savedAt: artwork.savedAt?.toMillis() ?? null,
  }));

  await AsyncStorage.setItem(SAVED_KEY, JSON.stringify(list));
}
