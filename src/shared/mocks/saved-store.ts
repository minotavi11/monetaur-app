// TODO: wire to Firestore onSnapshot + writeBatch (B8-02)
import { type SavedArtwork } from "@/shared/schemas/user";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Timestamp } from "firebase/firestore";
import { MOCK_MODE, mockDelay } from "./config";

let savedKey = "";

let saved = new Map<string, SavedArtwork>();

const listeners = new Set<() => void>();

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function notify() {
  listeners.forEach((listener) => listener());
}

export function reset() {
  saved = new Map();
  notify();
}

export function getSnapshot() {
  return saved;
}

export async function addSaved(artwork: SavedArtwork) {
  const previous = saved;
  const next = new Map(saved);
  next.set(artwork.artworkId, artwork);
  saved = next;
  notify();
  try {
    await mockDelay();
    if (MOCK_MODE === "errorSave") throw new Error("Mock save error");
    await persist();
  } catch (error) {
    saved = previous;
    notify();
    throw error;
  }
}

export async function removeSaved(id: string) {
  const previous = saved;
  const next = new Map(saved);
  next.delete(id);
  saved = next;
  notify();
  try {
    await mockDelay();
    if (MOCK_MODE === "errorSave") throw new Error("Mock delete error");
    await persist();
  } catch (error) {
    saved = previous;
    notify();
    throw error;
  }
}

async function persist() {
  const list = [...saved.values()].map((artwork) => ({
    ...artwork,
    savedAt: artwork.savedAt?.toMillis() ?? null,
  }));

  await AsyncStorage.setItem(savedKey, JSON.stringify(list));
}
// need this in order to parse the savedAt, otherwise we can't
type StoredArtwork = Omit<SavedArtwork, "savedAt"> & { savedAt: number | null };

export async function load(email: string) {
  savedKey = `\saved.artworks.${email}`;
  const stored = await AsyncStorage.getItem(savedKey);
  if (!stored) return;
  const parsedArtworks = JSON.parse(stored) as StoredArtwork[];
  const artwork = parsedArtworks.map((artwork) => ({
    ...artwork,
    savedAt:
      artwork.savedAt === null ? null : Timestamp.fromMillis(artwork.savedAt),
  }));
  const pairs = artwork.map((artwork) => [artwork.artworkId, artwork] as const);
  saved = new Map(pairs);
  notify();
}
