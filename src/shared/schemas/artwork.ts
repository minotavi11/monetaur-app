import { z } from "zod";

import { Qid } from "./primitives";

export const ArtworkListItemSchema = z.object({
  id: Qid,
  title: z.string(),
  artistId: Qid.nullable(),
  artistName: z.string().nullable(),
  year: z.number().nullable(),
  imageUrl: z.string(),
});

export type ArtworkListItem = z.infer<typeof ArtworkListItemSchema>;

export const ArtworkDetailSchema = ArtworkListItemSchema.extend({
  movements: z.string().nullable(),
  movementIds: z.array(Qid),
  genres: z.string().nullable(),
  materials: z.string().nullable(),
  collections: z.string().nullable(),
});
export type ArtworkDetail = z.infer<typeof ArtworkDetailSchema>;

export const OccupationSchema = z.enum(["painter", "sculptor"]);

export const ArtistResultSchema = z.object({
  id: Qid,
  name: z.string(),
  birthYear: z.number().nullable(),
  deathYear: z.number().nullable(),
  occupations: z.array(OccupationSchema),
  portraitUrl: z.string().nullable(),
});

export type ArtistResult = z.infer<typeof ArtistResultSchema>;
