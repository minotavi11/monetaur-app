# Monetaur — How Data Parsing Works

A short guide to how outside data becomes data the app can trust. Types and fields: `data-types.md`. Queries: `documentation.md` §6.5.

---

## 1. The idea

Data from outside the app (an API, a database) is **untrusted**: a field can be missing, in an odd format, or just wrong. Before a screen uses it, it goes through two steps:

1. **Check** — does it have the shape we expect?
2. **Clean** — turn awkward formats into simple ones.

If a single item fails, **drop that item** and keep the rest. One broken entry should never break a whole page.

This applies to any outside data, not only Wikidata.

---

## 2. The three layers

```
Wire  →  Row  →  App type  →  Screen
```

| Layer        | What it is                                     | Example                                      |
| ------------ | ---------------------------------------------- | -------------------------------------------- |
| **Wire**     | The raw response, exactly as the API sends it  | `"http://www.wikidata.org/entity/Q296"`      |
| **Row**      | One item, checked and cleaned                  | `"Q296"`                                     |
| **App type** | The final shape screens use (`data-types.md`)  | `{ id: "Q296", ... }`                        |

---

## 3. Wikidata example

### What Wikidata sends (wire)

A SPARQL response has a list of `bindings`. Each binding is one result row, and every value is wrapped in `{ type, value }`:

```json
{
  "work": { "type": "uri", "value": "http://www.wikidata.org/entity/Q12418" },
  "title": { "type": "literal", "value": "Mona Lisa" },
  "img": { "type": "uri", "value": "http://commons.wikimedia.org/wiki/Special:FilePath/Mona%20Lisa.jpg" },
  "inception": { "type": "literal", "value": "+1503-01-01T00:00:00Z" },
  "artistId": { "type": "uri", "value": "http://www.wikidata.org/entity/Q762" },
  "artist": { "type": "literal", "value": "Leonardo da Vinci" }
}
```

Any of these can be missing — for example `inception` when the date is unknown.

### What the screen gets (app type)

```json
{
  "id": "Q12418",
  "title": "Mona Lisa",
  "artistId": "Q762",
  "artistName": "Leonardo da Vinci",
  "year": 1503,
  "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/Mona%20Lisa.jpg"
}
```

### What changed

| Raw value                                | Helper              | Clean value |
| ---------------------------------------- | ------------------- | ----------- |
| `http://www.wikidata.org/entity/Q12418`  | `qidFromUrl`        | `Q12418`    |
| `+1503-01-01T00:00:00Z`                  | `yearFromIso`       | `1503`      |
| `-0500-01-01T00:00:00Z`                  | `yearFromIso`       | `-500`      |
| missing date                             | `yearFromIso`       | `null`      |
| `http://…/Special:FilePath/x.jpg?width=400` | `normalizeImageUrl` | `https://…/Special:FilePath/x.jpg` |
| `""` (empty list from `GROUP_CONCAT`)    | `emptyToNull`       | `null`      |

The helpers live in `src/shared/schemas/wikidata-parsers.ts`. They are plain functions, no Zod.

---

## 4. Who does what

| Piece                      | Job                                                                 |
| -------------------------- | ------------------------------------------------------------------- |
| `SparqlResponseSchema`     | Checks the whole response has `results.bindings`                     |
| Row schema                 | Checks one binding, then `.transform()` cleans it with the helpers   |
| `.pipe(AppTypeSchema)`     | Checks the cleaned result really matches the app type                |
| `parseRows(schema, rows)`  | Runs every row through the row schema, keeps the good ones, drops the bad ones (and warns in dev) |
| `mergeDetailRows(id, rows)`| The detail query can return several rows for one artwork — merges them into one `ArtworkDetail` |

---

## 5. Rules to remember

- **Never trust outside data.** Check it before using it.
- **Clean once, at the edge.** Screens never see raw Wikidata or Firestore data.
- **Drop, don't crash.** A bad row is removed; the rest still shows.
- **Missing is normal.** Unknown values become `null`, not errors.
