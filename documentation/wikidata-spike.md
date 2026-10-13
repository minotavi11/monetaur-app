# Wikidata Spike (B1-05)

Findings from running the Doc §6.5 queries against the live Wikidata Query Service (WDQS), 2026-10-13. Feeds B1-03 (curated data) and B7 (Wikidata client, search).

Closes open decisions 1, 2, 3 and 6 (Doc §12).

---

## Summary

| Decision | Result |
| --- | --- |
| 1. Curated artists | Keep 28 of 30. Replace Picasso → Juan Gris, Camille Claudel → Donatello. |
| 2. Movement QIDs | Keep 11 of 12. Replace Renaissance `Q4692` → High Renaissance `Q1474884`. |
| 3. Movement query | **Drop the creator-movement `UNION`.** Use the artwork's own `P135` only. |
| 6. Contact email | `mihaila.n.nicolaeoctavian25@stud.rau.ro` |

Also: add statue (`Q179700`) to the artwork types, after a performance check (see Artists).

---

## Movements

Works with an image (`P18`), typed painting or sculpture, tagged with the movement directly on the artwork (`P135`):

| QID | Label | Works |
| --- | --- | --- |
| `Q1474884` | High Renaissance | 622 |
| `Q40415` | Impressionism | 466 |
| `Q37853` | Baroque | 430 |
| `Q34636` | Art Nouveau | 396 |
| `Q37068` | Romanticism | 392 |
| `Q131808` | Mannerism | 358 |
| `Q14378` | Neoclassicism | 245 |
| `Q10857409` | Realism | 222 |
| `Q122960` | Rococo | 220 |
| `Q166713` | Post-Impressionism | 116 |
| `Q164800` | Symbolism | 97 |
| `Q42934` | Cubism | 84 |

Every movement has at least 4 pages of 20.

**Renaissance.** `Q4692` is the general Renaissance period: only 69 works are tagged with it directly (49 after the English-label filter). Renaissance artworks are tagged with sub-movements instead:

| QID | Label | Works |
| --- | --- | --- |
| `Q1474884` | High Renaissance | 622 |
| `Q1404472` | Italian Renaissance | 203 |
| `Q1472236` | Early Renaissance | 159 |
| `Q4692` | Renaissance | 69 |

→ Use `Q1474884` "High Renaissance", c. 1490–1530.

---

## Artists

Most curated artists have well over 20 works. Two fall short:

| Artist | Problem | Replacement |
| --- | --- | --- |
| Pablo Picasso `Q5593` | Under 20 works. Died 1973, so his works are under copyright and have no images on Commons. | **Juan Gris `Q151152`**: Cubism, died 1927, 205 works |
| Camille Claudel `Q120582` | 18 works, including statues | **Donatello `Q37562`**: sculptor, Renaissance, 40 works (63 with statues) |

Other Cubism candidates: Fernand Léger (365 works) and André Derain (76). Both died in 1954–1955, so their works are public domain as of 2026.

**Copyright rule:** artists who died less than 70 years ago have almost no images. Keep curated artists to deaths before ~1956.

**Statues.** Many sculptures are typed as statue (`Q179700`), not sculpture (`Q860861`). Counts with statue added:

| Artist | Sculpture only | + statue |
| --- | --- | --- |
| Rodin | 155 | 172 |
| Donatello | 40 | 63 |
| Canova | 38 | 53 |
| Claudel | 18 | 18 |
| Bernini | 60 | no result (likely timed out) |

→ Add `wd:Q179700` to `VALUES ?type`, but first test the full list query on Bernini.

---

## Queries (Doc §6.5)

Times are the first run of each query. Repeating an identical query returns in about 0.19 s from the WDQS cache, so repeat times don't count.

### Works by artist

| Artist | Offset 0 / 20 / 40 |
| --- | --- |
| Monet `Q296` | 0.8 / 5.3 / 0.7 s |
| Seurat `Q34013` | 0.5 / 0.5 / 1.3 s |
| Rodin `Q30755` | 0.6 / 0.6 / 0.6 s |

### Works by movement: with and without the `UNION`

| Movement | P135 only (offset 0 / 20 / 40) | With UNION (offset 0 / 20 / 40) |
| --- | --- | --- |
| Impressionism | 0.9 / 2.3 / 2.7 s | **14 / 19 / 29 s** |
| Renaissance `Q4692` | 0.5–0.7 s, only 49 works | 4.3 / 2.1 / 1.9 s |
| Art Nouveau | 4.9 / 1.5 / 1.7 s | 2.6 / 3.4 / 5.1 s |

**Decision 3:** drop the `UNION`. On large movements it is too slow and gets slower with each page (the WDQS timeout is 60 s). Without it, every curated movement still has 84+ works once Renaissance is replaced.

### Paging

`LIMIT 20 OFFSET 0/20/40` is stable. Repeat runs returned the same first and last item, and pages never overlap.

`ORDER BY ?work` sorts QIDs as text (`Q102422380` comes before `Q10271033`). The order is stable, just not numeric, which is fine for paging.

### Artwork detail

| Case | Example | Rows |
| --- | --- | --- |
| Several creators | `Q50324041` Satyr and Girl with a Basket of Fruit | 4 (one per creator) |
| No movement | every Rubens work checked | — |
| No collection | `Q111309200` Portret van Helena Fourment | — |

- Artworks almost never have `P135`. None of the ~60 Rubens works checked had one, so the Art View's fallback to the creator's movement (Doc §6.5) is the normal path, not an edge case.
- Empty `GROUP_CONCAT` fields come back as `""` (`movements`, `materials`). `movementIds` is **missing completely** when there are no movements.
- One creator of `Q50324041` is an **unknown value**. Its `creator` is `http://www.wikidata.org/.well-known/genid/…`, and `creatorLabel` is that same URL.

---

## Search (Doc §6.6)

### Name lookup (`wbsearchentities`)

About 0.4–0.5 s per request.

| Term | Result |
| --- | --- |
| `van` | Mostly places and names (Van, Vancouver, Vanuatu…). Only Anthony van Dyck classifies as an artist. |
| `monet` | Claude Monet, then noise (currency, month, communes, an asteroid). Classifies to Claude Monet and Charles Monnet. |
| `blue horses` | 5 items labelled "Blue Horses…". Only "blue horses on Aruba" classifies as an artwork. |

- It matches **label prefixes and aliases**, not the artist of a work. "blue horses" does not find Franz Marc's "The Large Blue Horses", and "monet" finds no Monet paintings.
- 20 candidates is enough. Most get discarded by classification.

### Classification (`VALUES ?item { … }`)

- Usually 0.35–0.6 s. Two cold runs took **10–12 s**. Rewriting the query (`FILTER IN` instead of `VALUES ?occ`) made no difference, so it's server variance → B7-04 needs a loading state and must cancel stale requests.
- Charles Monnet's label exists only in `mul`, so `wikibase:language "en"` returns his QID as the name → use `"en,mul"`.

---

## Images (Doc §6.7)

`P18` values come back URL-encoded: `http://commons.wikimedia.org/wiki/Special:FilePath/Van%20Gogh%20-%20B%C3%A4ume%20und%20Unterholz.jpeg`. File names with spaces, commas, brackets and accents were all checked.

`Special:FilePath/<file>?width=400` redirects twice:

1. `Special:FilePath` → `302` → `Special:Redirect/file/…&width=400`
2. `Special:Redirect` → `upload.wikimedia.org` (the image)

**Expo Go test:** _to do — load one image with `expo-image` and the `Api-User-Agent` header, and confirm it renders after both redirects._

---

## Header (Doc §6.1)

```
Api-User-Agent: Monetaur/1.0 (student project; mihaila.n.nicolaeoctavian25@stud.rau.ro)
```

Institutional address only. The header is in the source code, so the personal email stays out of the public repo.

---

## Parsing rules for B7

| Rule | Why |
| --- | --- |
| Skip creators whose URL contains `/.well-known/genid/` | "Unknown value": not a QID, and the label is a URL |
| Use `wikibase:language "en,mul"` | Some labels exist only in `mul` |
| A label equal to the item's QID means "no label" | The label service falls back to the QID, e.g. `Q59262029` |
| `inception` / `date` is optional | Some works have no `P571` |
| `yearFromIso` accepts plain years (`"1840"`) | `YEAR()` returns an integer literal, not an ISO date |
| Search classification returns `image`, `born`, `died` | `SearchArtistRowSchema` currently expects `portrait`, `birth`, `death`, `occupations`. Align them in B7-04. |

---

## Samples

Real responses, trimmed, in `src/shared/mocks/samples/`:

| File | Source |
| --- | --- |
| `artist-works.json` | Works by artist, Monet `Q296`, 3 rows (one without `inception`) |
| `detail.json` | Detail, `Q50324041`, 4 rows (incl. unknown-value creator) |
| `search-entities.json` | `wbsearchentities` for "monet", limit 3 |
| `search-classify.json` | Classification for "monet" |
| `search-classify-van.json` | Classification for "van" |

---

## Follow-ups

- [ ] `movements.ts`: Renaissance → `Q1474884` "High Renaissance", 1490–1530
- [ ] `artists.ts`: Picasso → Juan Gris; Claudel → Donatello; update the `movementId` of Leonardo, Michelangelo, Raphael, Titian
- [ ] Doc §6.3: replace "Renaissance" with "High Renaissance" in the movement list
- [ ] Doc §6.5: remove the `UNION` from the movement query; add `wd:Q179700` to `?type` once Bernini is tested
- [ ] Doc §12: mark decisions 1, 2, 3, 6 closed
- [ ] Expo Go image test
