import { z } from "zod";

export const WbSearchResponseSchema = z.object({
  search: z.array(
    z.object({
      id: z.string(),
      label: z.string().optional(),
      description: z.string().optional(),
    }),
  ),
});

export type WbSearchResponse = z.infer<typeof WbSearchResponseSchema>;
