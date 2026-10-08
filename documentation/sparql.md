# Monetaur — SPARQL Basics

A beginner's guide to SPARQL, the query language the app uses to get artworks from Wikidata. Full queries: `documentation.md` §6.5. How the answers are cleaned: `data-parsing.md`.

---

## 1. What SPARQL is

SPARQL is to Wikidata what SQL is to a database: you send a query, you get rows back.

The big difference is how the data is stored. SQL uses **tables**. Wikidata stores **facts**, each made of three parts:

```
subject     property      value
Mona Lisa   creator       Leonardo da Vinci
Mona Lisa   inception     1503
Mona Lisa   instance of   painting
```

Everything has an ID instead of a name:

| Kind     | Starts with | Example                                         |
| -------- | ----------- | ----------------------------------------------- |
| Item     | `Q`         | `Q12418` = Mona Lisa, `Q296` = Claude Monet     |
| Property | `P`         | `P170` = creator, `P18` = image, `P571` = date  |

The full list the app uses is in `documentation.md` §6.2.

Try any query live at https://query.wikidata.org.

---

## 2. Reading a query

A small version of "works by Monet":

```sparql
SELECT ?work ?title WHERE {
  ?work wdt:P170 wd:Q296.          # ?work has creator Monet
  ?work wdt:P31  wd:Q3305213.      # ?work is a painting
  ?work rdfs:label ?title.         # get its name...
  FILTER(LANG(?title) = "en")      # ...in English
}
LIMIT 20
```

| Piece             | Meaning                                                        | SQL equivalent      |
| ----------------- | -------------------------------------------------------------- | ------------------- |
| `?work`, `?title` | Variables — blanks Wikidata fills in                           | Column names        |
| `SELECT ...`      | Which variables you want back                                  | `SELECT`            |
| `WHERE { ... }`   | Facts that must be true                                        | `WHERE` + `JOIN`    |
| `wd:Q296`         | A specific item (Monet)                                        | A fixed value       |
| `wdt:P170`        | A property (creator)                                           | A column            |
| `FILTER(...)`     | Extra condition                                                | `WHERE` condition   |
| `LIMIT` `OFFSET`  | Page size and where to start                                   | Same                |

Each line in `WHERE` reads like a sentence: **subject → property → value**.

---

## 3. Extra keywords in our queries

| Keyword          | What it does                                                                          | Why we use it                                          |
| ---------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `OPTIONAL { }`   | Include the fact if it exists; don't drop the row if it doesn't                       | Many artworks have no date or movement                 |
| `VALUES ?x { }`  | Give a variable a fixed list of options                                               | Pick the artist, or allow painting **or** sculpture    |
| `UNION`          | Match either pattern                                                                  | Work's movement **or** its creator's movement          |
| `GROUP BY`       | One row per item                                                                      | An artwork can have several images or labels           |
| `SAMPLE(?x)`     | Inside a group, pick any one value                                                    | Keep just one image/title per artwork                  |
| `GROUP_CONCAT`   | Inside a group, join all values into one text                                         | "Impressionism, Realism" in the Art View               |
| `ORDER BY`       | Fixed order                                                                           | Pages stay consistent when scrolling                   |

---

## 4. What comes back

Wikidata answers in JSON. Each result row is one object in `bindings`, and every value is wrapped in `{ type, value }`:

```json
{
  "head": { "vars": ["work", "title"] },
  "results": {
    "bindings": [
      {
        "work": { "type": "uri", "value": "http://www.wikidata.org/entity/Q12418" },
        "title": { "type": "literal", "value": "Mona Lisa" }
      }
    ]
  }
}
```

Things to know:

- **IDs come back as full URLs** — `http://www.wikidata.org/entity/Q12418`, not `Q12418`.
- **Dates come back as ISO text** — `+1503-01-01T00:00:00Z`, sometimes negative for BC.
- **Missing `OPTIONAL` values are simply absent** — the key is not in the row at all.
- **Empty `GROUP_CONCAT` is `""`**, not missing.
- **The detail query can return several rows** for one artwork (e.g. two creators). The app merges them.

All of this is cleaned in `sparql.ts` using the helpers in `wikidata-parsers.ts` (see `data-parsing.md`).

---

## 5. The app's queries

| Query                 | Used on                         | Returns                           | Becomes                              |
| --------------------- | ------------------------------- | --------------------------------- | ------------------------------------ |
| Works by artist       | Artist of the Day, artist search | 20 artworks per page              | `ArtworkListItem`                    |
| Works by movement     | Movement picker                 | 20 artworks per page              | `ArtworkListItem`                    |
| Artwork detail        | Art View                        | One artwork's details (1+ rows)   | `ArtworkDetail`                      |
| Search classification | Home search                     | Artists and artworks from 20 IDs  | `ArtistResult`, `ArtworkListItem`    |

Search first uses a faster, non-SPARQL lookup (`wbsearchentities`) to find IDs by name, then the classification query fills in the details (`documentation.md` §6.6).
