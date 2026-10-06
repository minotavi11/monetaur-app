# Monetaur — Data Types

Every piece of data the app uses, in plain words. All schemas live in `src/shared/schemas/`. Each schema also exports its TypeScript type (`z.infer`).

Source of truth: `documentation.md` §5.2, §5.3, §8.4, §9.3.

---

## 1. Primitives (`primitives.ts`)

Small rules for one value. Reused by everything else.

| Name               | What it is                     | Rule                                  | Error message(s)                                                          |
| ------------------ | ------------------------------ | ------------------------------------- | ------------------------------------------------------------------------- |
| `Email`            | An email address               | Valid email                           | "Enter a valid email"                                                     |
| `Password`         | A new password                 | At least 8 characters                 | "At least 8 characters"                                                   |
| `RequiredPassword` | An existing password (login)   | Not empty                             | "Enter your password"                                                     |
| `Username`         | The user's display name        | Trimmed, 3–20 chars, `a-z A-Z 0-9 _ .` | "At least 3 characters", "At most 20 characters", "Only letters, numbers, \_ and ." |
| `SearchQuery`      | Text typed into a search bar   | Trimmed, 2–60 chars                   | "Type at least 2 characters", "At most 60 characters"                     |
| `Qid`              | A Wikidata id, e.g. `Q296`     | `Q` followed by digits                | "Invalid id"                                                              |

---

## 2. Forms (`auth.ts`)

What each form sends when submitted. Built from the primitives.

| Form            | Fields                                                | Extra check                                                                                  |
| --------------- | ----------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Login           | `email`, `password`                                   | —                                                                                            |
| Register        | `username`, `email`, `password`, `confirmPassword`    | Passwords match → "Passwords don't match"                                                    |
| Change password | `currentPassword`, `newPassword`, `confirmPassword`   | Passwords match → "Passwords don't match"; new ≠ current → "Choose a different password"     |
| Delete account  | `password`                                            | —                                                                                            |

---

## 3. App types

The clean shapes screens use. Screens never see raw Wikidata or Firestore data.

### Movement

An art movement from the curated list (`movements.ts`).

| Field       | Type   | Example         |
| ----------- | ------ | --------------- |
| `id`        | Qid    | `Q40415`        |
| `name`      | string | "Impressionism" |
| `startYear` | number | 1860            |
| `endYear`   | number | 1900            |

### CuratedArtist

An artist from the Artist of the Day list (`artists.ts`).

| Field          | Type                        | Example         |
| -------------- | --------------------------- | --------------- |
| `id`           | Qid                         | `Q296`          |
| `name`         | string                      | "Claude Monet"  |
| `birthYear`    | number                      | 1840            |
| `deathYear`    | number                      | 1926            |
| `movementId`   | Qid                         | `Q40415`        |
| `movementName` | string                      | "Impressionism" |
| `occupations`  | `"painter"` \| `"sculptor"` list | `["painter"]` |

### ArtworkListItem

One artwork in a feed or search result.

| Field        | Type           | Notes                          |
| ------------ | -------------- | ------------------------------ |
| `id`         | Qid            |                                |
| `title`      | string         |                                |
| `artistId`   | Qid \| null    |                                |
| `artistName` | string \| null |                                |
| `year`       | number \| null | Negative for BC                |
| `imageUrl`   | string         | `https`, no `?width=`          |

### ArtworkDetail

Everything in `ArtworkListItem`, plus the Art View details.

| Field         | Type           | Notes                                        |
| ------------- | -------------- | -------------------------------------------- |
| `movements`   | string \| null | Display text, e.g. "Impressionism, Realism"  |
| `movementIds` | Qid[]          | Only movements that exist in `movements.ts`  |
| `genres`      | string \| null | Display text                                 |
| `materials`   | string \| null | Display text                                 |
| `collections` | string \| null | Display text ("Held at")                     |

### ArtistResult

An artist found by search.

| Field         | Type                        |
| ------------- | --------------------------- |
| `id`          | Qid                         |
| `name`        | string                      |
| `birthYear`   | number \| null              |
| `deathYear`   | number \| null              |
| `occupations` | `"painter"` \| `"sculptor"` list |
| `portraitUrl` | string \| null              |

Image width and height are **not** part of these types. They come from `expo-image` when the image loads.

---

## 4. Firestore documents

What is stored in the database. Fields match `documentation.md` §5.2 and §5.3 exactly.

### UserProfile — `users/{uid}`

| Field         | Type      |
| ------------- | --------- |
| `username`    | string    |
| `email`       | string    |
| `avatarStyle` | string    |
| `avatarSeed`  | string    |
| `savedIds`    | Qid[]     |
| `createdAt`   | Timestamp |

### SavedArtwork — `users/{uid}/savedArtworks/{artworkId}`

| Field          | Type              | Notes                                   |
| -------------- | ----------------- | --------------------------------------- |
| `artworkId`    | Qid               |                                         |
| `title`        | string            |                                         |
| `artistId`     | Qid \| null       |                                         |
| `artistName`   | string \| null    |                                         |
| `movementId`   | Qid \| null       | Curated movements only                  |
| `movementName` | string \| null    |                                         |
| `year`         | number \| null    |                                         |
| `imageUrl`     | string            |                                         |
| `imageWidth`   | number            |                                         |
| `imageHeight`  | number            |                                         |
| `searchTokens` | string[]          | Lowercase word prefixes                 |
| `savedAt`      | Timestamp \| null | `null` until the server confirms a save |

---

## 5. Wikidata responses

Wikidata data goes through three steps before a screen sees it:

1. **Wire** — the raw response, checked for the right shape (`sparql.ts`, `wbsearch.ts`).
2. **Row** — each result row is cleaned: URLs become QIDs, dates become years, image URLs get `https`. Broken rows are dropped, not thrown.
3. **App type** — the cleaned row is an `ArtworkListItem`, `ArtworkDetail` or `ArtistResult` (Section 3).

| Wikidata query       | Becomes                              |
| -------------------- | ------------------------------------ |
| Works by artist      | `ArtworkListItem`                    |
| Works by movement    | `ArtworkListItem`                    |
| Artwork detail       | `ArtworkDetail` (rows merged by QID) |
| Search               | `ArtistResult` and `ArtworkListItem` |
