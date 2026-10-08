import { z } from "zod";
import {
  ArtistResultSchema,
  ArtworkDetailSchema,
  ArtworkListItemSchema,
  type ArtworkDetail,
} from "./artwork";
import {
  emptyToNull,
  normalizeImageUrl,
  qidFromUrl,
  yearFromIso,
} from "./wikidata-parsers";

export const BindingSchema = z.object({
  type: z.string(),
  value: z.string(),
});

export type Binding = z.infer<typeof BindingSchema>;

export const SparqlResponseSchema = z.object({
  head: z.object({ vars: z.array(z.string()) }),
  results: z.object({
    bindings: z.array(z.record(z.string(), BindingSchema)),
  }),
});
export type SparqlResponse = z.infer<typeof SparqlResponseSchema>;

export const ArtworkListRowSchema = z
  .object({
    work: BindingSchema,
    title: BindingSchema,
    img: BindingSchema,
    inception: BindingSchema.optional(),
    artistId: BindingSchema.optional(),
    artist: BindingSchema.optional(),
  })
  .transform((r) => ({
    id: qidFromUrl(r.work.value),
    title: r.title.value,
    artistId: r.artistId ? qidFromUrl(r.artistId.value) : null,
    artistName: r.artist ? (r.artist.value ?? null) : null,
    year: r.inception ? yearFromIso(r.inception.value) : null,
    imageUrl: normalizeImageUrl(r.img.value),
  }))
  .pipe(ArtworkListItemSchema);

export const DetailRowSchema = z
  .object({
    workLabel: BindingSchema,
    creator: BindingSchema.optional(),
    creatorLabel: BindingSchema.optional(),
    date: BindingSchema.optional(),
    image: BindingSchema.optional(),
    movements: BindingSchema.optional(),
    movementIds: BindingSchema.optional(),
    genres: BindingSchema.optional(),
    materials: BindingSchema.optional(),
    collections: BindingSchema.optional(),
  })
  .transform((r) => ({
    title: r.workLabel.value,
    artistId: r.creator ? qidFromUrl(r.creator.value) : null,
    artistName: r.creatorLabel ? (r.creatorLabel.value ?? null) : null,
    year: r.date ? yearFromIso(r.date.value) : null,
    imageUrl: r.image ? normalizeImageUrl(r.image.value) : null,
    movementIds: r.movementIds?.value
      ? r.movementIds.value.split(",").map(qidFromUrl)
      : [],
    movements: emptyToNull(r.movements?.value),
    genres: emptyToNull(r.genres?.value),
    materials: emptyToNull(r.materials?.value),
    collections: emptyToNull(r.collections?.value),
  }));

export type DetailRow = z.infer<typeof DetailRowSchema>;

export function mergeDetailRows(
  id: string,
  rows: DetailRow[],
): ArtworkDetail | null {
  const first = rows[0];
  if (!first) return null;

  const movementIds = [...new Set(rows.flatMap((r) => r.movementIds))];

  const result = ArtworkDetailSchema.safeParse({ ...first, id, movementIds });
  return result.success ? result.data : null;
}

// TODO: finalize with the classification query (B7-04)
export const SearchArtistRowSchema = z
  .object({
    item: BindingSchema,
    itemLabel: BindingSchema,
    birth: BindingSchema.optional(),
    death: BindingSchema.optional(),
    occupations: BindingSchema,
    portrait: BindingSchema.optional(),
  })
  .transform((r) => ({
    id: qidFromUrl(r.item.value),
    name: r.itemLabel.value,
    birthYear: yearFromIso(r.birth?.value),
    deathYear: yearFromIso(r.death?.value),
    occupations: r.occupations.value.split(","),
    portraitUrl: r.portrait ? normalizeImageUrl(r.portrait.value) : null,
  }))
  .pipe(ArtistResultSchema);

export function parseRows<T extends z.ZodType>(
  schema: T,
  bindings: unknown[],
): z.output<T>[] {
  const rows: z.output<T>[] = [];
  for (const binding of bindings) {
    const result = schema.safeParse(binding);
    if (result.success) rows.push(result.data);
  }
  const dropped = bindings.length - rows.length;
  if (__DEV__ && dropped > 0) {
    console.warn(`parseRows: dropped ${dropped} invalid row(s)`);
  }
  return rows;
}
