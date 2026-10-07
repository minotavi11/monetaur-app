import { z } from "zod";
import { OccupationSchema } from "./artwork";
import { Qid } from "./primitives";

export const MovementSchema = z.object({
  id: Qid,
  name: z.string(),
  startYear: z.number(),
  endYear: z.number(),
});

export type Movement = z.infer<typeof MovementSchema>;

export const CuratedArtistSchema = z.object({
  id: Qid,
  name: z.string(),
  birthYear: z.number(),
  deathYear: z.number(),
  movementId: Qid,
  movementName: z.string(),
  occupations: z.array(OccupationSchema),
});

export type CuratedArtist = z.infer<typeof CuratedArtistSchema>;
