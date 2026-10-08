import { Timestamp } from "firebase/firestore";
import { z } from "zod";
import { Qid } from "./primitives";

export const UserProfileSchema = z.object({
  username: z.string(),
  email: z.string(),
  avatarStyle: z.string(),
  avatarSeed: z.string(),
  savedIds: z.array(Qid),
  createdAt: z.instanceof(Timestamp),
});

export type UserProfile = z.infer<typeof UserProfileSchema>;

export const SavedArtworkSchema = z.object({
  artworkId: Qid,
  title: z.string(),
  artistId: Qid.nullable(),
  artistName: z.string().nullable(),
  movementId: Qid.nullable(),
  movementName: z.string().nullable(),
  year: z.number().nullable(),
  imageUrl: z.string(),
  imageWidth: z.number(),
  imageHeight: z.number(),
  searchTokens: z.array(z.string()),
  savedAt: z.instanceof(Timestamp).nullable(),
});

export type SavedArtwork = z.infer<typeof SavedArtworkSchema>;
