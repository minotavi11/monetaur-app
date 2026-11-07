# Monetaur: All Issues

All issues for batches B1 to B10 in one file. GitHub numbers are in each batch's table.

## Contents

- [B1-01: Fonts & Theme Alignment](#b1-01-fonts--theme-alignment)
- [B1-02: Zod Schemas & App Types](#b1-02-zod-schemas--app-types)
- [B1-03: Curated Data (Movements & Artists)](#b1-03-curated-data-movements--artists)
- [B1-04: Mock Data Layer & Utilities](#b1-04-mock-data-layer--utilities)
- [B1-05: Wikidata Spike](#b1-05-wikidata-spike)
- [B1-06: Root Layout & Mock Auth](#b1-06-root-layout--mock-auth)
- [B1-07: Route Shells & Tab Bar](#b1-07-route-shells--tab-bar)
- [B2-01: Login View](#b2-01-login-view)
- [B2-02: Register View](#b2-02-register-view)
- [B2-03: Auth Error Mapping](#b2-03-auth-error-mapping)
- [B2-04: Auth Navigation & Back Rules](#b2-04-auth-navigation--back-rules)
- [B3-01: Home View: Artist of the Day](#b3-01-home-view-artist-of-the-day)
- [B3-02: Home Loading, Error & Empty States](#b3-02-home-loading-error--empty-states)
- [B3-03: Saving Artworks from the Feed](#b3-03-saving-artworks-from-the-feed)
- [B3-04: Search Bar & Hero Collapse](#b3-04-search-bar--hero-collapse)
- [B3-05: Movement Mode & Movements Sheet](#b3-05-movement-mode--movements-sheet)
- [B3-06: Search Mode](#b3-06-search-mode)
- [B3-07: Home Mode Transitions & Back Rules](#b3-07-home-mode-transitions--back-rules)
- [B4-01: Art View: Top Bar, Image & Save](#b4-01-art-view-top-bar-image--save)
- [B4-02: Art View: Details, Loading & Errors](#b4-02-art-view-details-loading--errors)
- [B5-01: Saved View: Masonry & Count](#b5-01-saved-view-masonry--count)
- [B5-02: Saved Search & Movement Filter](#b5-02-saved-search--movement-filter)
- [B5-03: Saved Loading, Empty & Error States](#b5-03-saved-loading-empty--error-states)
- [B6-01: Profile View](#b6-01-profile-view)
- [B6-02: Change Password Sheet](#b6-02-change-password-sheet)
- [B6-03: Delete Account Sheet](#b6-03-delete-account-sheet)
- [B6-04: FE Review & Mock Smoke Test](#b6-04-fe-review--mock-smoke-test)
- [B7-01: Wikidata Client](#b7-01-wikidata-client)
- [B7-02: Artist & Movement Works Queries](#b7-02-artist--movement-works-queries)
- [B7-03: Artwork Detail Query](#b7-03-artwork-detail-query)
- [B7-04: Search Flow](#b7-04-search-flow)
- [B7-05: Verified Curated Data](#b7-05-verified-curated-data)
- [B7-06: Cache Rules & Commons Images](#b7-06-cache-rules--commons-images)
- [B8-01: Firebase Auth & User Document](#b8-01-firebase-auth--user-document)
- [B8-02: Saving Artworks (Firestore)](#b8-02-saving-artworks-firestore)
- [B8-03: Saved Queries & Pagination](#b8-03-saved-queries--pagination)
- [B8-04: Change Password (Firebase)](#b8-04-change-password-firebase)
- [B8-05: Hard Delete Account](#b8-05-hard-delete-account)
- [B8-06: Log Out & Session Persistence](#b8-06-log-out--session-persistence)
- [B8-07: Rules, Indexes & Go Live](#b8-07-rules-indexes--go-live)
- [B9-01: Remove Mocks, Toggles & Dead Code](#b9-01-remove-mocks-toggles--dead-code)
- [B9-02: Edge Cases: Offline, Slow & Odd Data](#b9-02-edge-cases-offline-slow--odd-data)
- [B9-03: Performance Pass](#b9-03-performance-pass)
- [B9-04: Accessibility Pass](#b9-04-accessibility-pass)
- [B9-05: App Icon, Splash & Version Sync](#b9-05-app-icon-splash--version-sync)
- [B9-06: Final QA & Release Build](#b9-06-final-qa--release-build)
- [B10-01: Form (Auth & Sheet Forms)](#b10-01-form-auth--sheet-forms)
- [B10-02: Hero (Left, Visual, Icon)](#b10-02-hero-left-visual-icon)
- [B10-03: SearchBar](#b10-03-searchbar)
- [B10-04: MovementsSheet](#b10-04-movementssheet)
- [B10-05: ArtworkImage](#b10-05-artworkimage)
- [B10-06: ArtworkCollection (Feed & Masonry)](#b10-06-artworkcollection-feed--masonry)
- [B10-07: ListRow](#b10-07-listrow)
- [B10-08: ArtworkInfo](#b10-08-artworkinfo)
- [B10-09: BottomSheet](#b10-09-bottomsheet)
- [B10-10: Section](#b10-10-section)
- [B10-11: BottomTabBar](#b10-11-bottomtabbar)
- [B10-12: TopBar](#b10-12-topbar)
- [B10-13: Toast](#b10-13-toast)
- [B10-14: App Container (Root Frame)](#b10-14-app-container-root-frame)
- [B10-15: Navigation Shell](#b10-15-navigation-shell)

---

# B1 · Foundations: issues

Milestone: **B1 · Foundations**. Labels: `batch:B1`, plus `type:*` and `size:*` as listed per issue.

Suggested order: **#5** and **#1** first (in parallel), then **#2**, **#3**, **#4**, **#6**, **#7**. #3 uses the QIDs found in #5.

References use section numbers of `docs/documentation.md` ("Doc §") and `docs/ui-spec.md` ("UI §"). IDs like #2 become `#<number>` once the issues exist on GitHub.

| ID    | Title                                   | Type   | Size | Depends on   |
| ----- | --------------------------------------- | ------ | ---- | ------------ |
| B1-01 · #1 | Fonts & Theme Alignment                 | chore  | M    | none         |
| B1-02 · #2 | Zod Schemas & App Types                 | fe     | L    | none         |
| B1-03 · #3 | Curated Data (Movements & Artists)      | fe     | M    | #2, #5 |
| B1-04 · #4 | Mock Data Layer & Utilities             | fe     | L    | #2, #3 |
| B1-05 · #5 | Wikidata Spike                          | chore  | M    | none         |
| B1-06 · #6 | Root Layout & Mock Auth                 | fe     | M    | #4        |
| B1-07 · #7 | Route Shells & Tab Bar                  | fe     | M    | #6        |

---

## B1-01: Fonts & Theme Alignment

`batch:B1` `type:chore` `size:M`

## Description

Bring the repo in line with the finished design before any screen is built: add the logo font, verify the theme tokens, check which packages and HeroUI components really exist, and fix the small doc drift found in the audit. No screens are touched.

**Reference:** Doc §2.2, §4.3, §4.8, §4.9, §12 (decision 5). UI §2.2.

---

## Implementation Notes

- **Packages.** Check `package.json` for `expo-image` and `expo-font`; install whatever is missing with `pnpm exec expo install`. Install `@expo-google-fonts/instrument-serif` the same way.
- **Fonts.** Import the italic Instrument Serif weight and add it to `useFonts` in `src/app/_layout.tsx` (import AND list, see theming guide §6). Confirm the exact export name (expected `InstrumentSerif_400Regular_Italic`) and fix Doc §4.3 if it differs.
- **`src/theme.css`.** Open it and compare with Doc §4.2–4.6.
  - If the font tokens are named `font-regular`…`font-extrabold`, rename them to `font-inter-*` (the theming guide warns that `font-bold` clashes with Tailwind's weight class) and update every `typo-*` utility that uses them.
  - Add a `--font-logo` token for Instrument Serif Italic.
  - Check that every token in Doc §4.2 exists with the right value. Add what is missing, do not add anything else.
- **HeroUI Native names.** Check the current docs for `Button`, `TextField`/`InputGroup`, `BottomSheet`, `Toast`, `Chip`, `Spinner`, `Skeleton`, `Avatar`, `Divider`. Update Doc §4.8 with the real names and mark Doc §12 decision 5 as closed. Note any component that does not exist; later issues build it instead.
- **Guides.** In `docs/guides/`: replace `pnpm exec expo start -c` with `pnpm start:clean` (theming and Firebase guides); update the theming guide's usage columns (`title` for section/sheet/empty-state titles, `body-strong` for artist and settings rows, `shadow-floating` only for toasts and the sticky search strip) and add the logo font.
- **Doc housekeeping.** Put `documentation.md` and `ui-spec.md` in `docs/`, the four guides in `docs/guides/`, and delete the duplicate UI spec (`claude/monetaur-ui-spec.md`).
- Add a short `// TODO` nowhere. This issue changes config and docs only.

## Links & Research

**Built on (earlier issues):**
- none (first issue of the project)

**Project docs:**
- Theming guide §2 to §4, §6 (tokens, fonts)
- Setup history §9, §11, §13, §14
- Documentation §4.2 to §4.9, §12 (decision 5)

**External docs:**
- [Expo: Fonts](https://docs.expo.dev/develop/user-interface/fonts/): `useFonts` and holding the splash
- [Expo Google Fonts (package list and export names)](https://github.com/expo/google-fonts): exact export name of the Instrument Serif italic
- [HeroUI Native: quick start (then the component pages)](https://v3.heroui.com/docs/native/getting-started/quick-start): real component names and props (closes open decision 5)
- [Uniwind: CSS API (`@theme`, `@utility`, variants)](https://docs.uniwind.dev/api/css): how `theme.css` tokens become classes
- [Expo: expo-image](https://docs.expo.dev/versions/latest/sdk/image/): needed by every image in the app

---

## Acceptance Criteria

- [ ] `expo-image`, `expo-font` and `@expo-google-fonts/instrument-serif` are in `package.json` at SDK 57-compatible versions (`pnpm deps:check` passes)
- [ ] Instrument Serif Italic is imported and listed in `useFonts`; the app starts without a font error
- [ ] Font tokens are `font-inter-*` plus `font-logo`; every `typo-*` utility still resolves its font
- [ ] `theme.css` contains every token from Doc §4.2–4.6 with the documented values
- [ ] Doc §4.8 lists the real HeroUI Native component names; Doc §12 decision 5 is closed
- [ ] Guides use `pnpm start:clean`; theming guide usage tables match Doc §4.3 and §4.6
- [ ] Docs live in `docs/`, the duplicate UI spec is deleted
- [ ] `pnpm check` passes

---

## B1-02: Zod Schemas & App Types

`batch:B1` `type:fe` `size:L`

## Description

Create every Zod schema and inferred type in one place, before any screen exists. Mocks (#4) and the real Wikidata and Firebase code (B7, B8) both go through these schemas, so the UI never sees raw data. Wikidata data passes through three layers: **wire** (raw SPARQL bindings) → **row schema** (parses, normalizes, drops bad rows) → **app type** (what screens use).

**Reference:** Doc §5.2, §5.3, §6.5, §8.4.1–8.4.5, §9.3. UI §4.2 (copy of validation messages).

---

## Implementation Notes

All files in `src/shared/schemas/`. Every schema file exports the schema and its inferred type (`export type LoginInput = z.infer<typeof LoginSchema>`). Zod v4 syntax (`z.email({ error: "…" })`).

**1. Primitives** (`primitives.ts`, Doc §8.4.1). Every rule has an explicit message; screens never override them.

| Primitive          | Rule                                              | Messages                                                                                      |
| ------------------ | ------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `Email`            | `z.email()`                                       | `"Enter a valid email"`                                                                       |
| `Password`         | min 8                                             | `"At least 8 characters"`                                                                     |
| `RequiredPassword` | min 1                                             | `"Enter your password"`                                                                       |
| `Username`         | trim, 3–20, `/^[a-zA-Z0-9_.]+$/`                  | `"At least 3 characters"`, `"At most 20 characters"`, `"Only letters, numbers, _ and ."`      |
| `SearchQuery`      | trim, 2–60                                        | `"Type at least 2 characters"`, `"At most 60 characters"`                                     |
| `Qid`              | `/^Q\d+$/`                                        | `"Invalid id"`                                                                                |

**2. Form schemas** (`auth.ts`, Doc §8.4.2): `LoginSchema`, `RegisterSchema` (confirm password refined with `path: ["confirmPassword"]`, `"Passwords don't match"`), `ChangePasswordSchema` (match refinement and `"Choose a different password"` when new equals current), `DeleteAccountSchema`.

**3. App types** (Doc §8.4.5): `ArtworkListItem`, `ArtworkDetail`, `ArtistResult`, `CuratedArtist`, `Movement`, `SavedArtwork` (Doc §5.3, `savedAt` nullable), `UserProfile` (Doc §5.2). Image width and height are **not** part of the list/detail types.

**4. Wire and row schemas** (`sparql.ts`, `wbsearch.ts`, Doc §8.4.4)
- `SparqlResponseSchema` and `WbSearchResponseSchema` exactly as in Doc §8.4.4.
- One row schema per query in Doc §6.5, each transforming bindings into an app type:
  - works by artist and works by movement → `ArtworkListItem` (columns: `work`, `title`, `img`, `inception`, `artistId`, `artist`)
  - artwork detail → raw detail row (`workLabel`, `creator`, `creatorLabel`, `date`, `image`, `movements`, `movementIds`, `genres`, `materials`, `collections`). The query can return several rows per artwork, so also write `mergeDetailRows(rows)` that merges them by QID into one `ArtworkDetail`. `movementIds` stays unfiltered here; the artworks API layer later keeps only IDs present in `movements.ts` (#4 for mocks, #30 for real).
  - search classification → `ArtistResult` and `ArtworkListItem` rows. The exact query is finalized in #31, so keep this schema small and mark it `// TODO: finalize with the classification query (B7-04)`.
- Helpers (`wikidata-parsers.ts`): `qidFromUrl("http://www.wikidata.org/entity/Q296") → "Q296"`, `yearFromIso("1872-01-01T00:00:00Z") → 1872`, including a leading `+` and negative years (`"-0500-…" → -500`), `normalizeImageUrl` (forces `https`, keeps the `Special:FilePath` URL without a width), `emptyToNull` (empty `GROUP_CONCAT` string → `null`).
- **Rows that fail parsing are dropped, not thrown.** Provide `parseRows(schema, bindings)` that returns the valid rows and, in `__DEV__`, `console.warn`s how many were dropped.
- `SavedArtworkSchema` validates Firestore documents read in Saved (Doc §5.3).

## Links & Research

**Built on (earlier issues):**
- none (schemas come before any screen)

**Project docs:**
- Documentation §5.2, §5.3, §6.5, §8.4.1 to §8.4.5, §9.3
- Firebase guide §1 ("No schema: Zod keeps the data shape consistent")
- UI spec §4.2 (validation copy)

**External docs:**
- [Zod: API reference](https://zod.dev/api): Zod v4 syntax: `z.email`, `error`, refinements, transforms
- [TanStack Form: overview](https://tanstack.com/form/latest/docs/overview): forms accept Zod schemas directly (Standard Schema)
- [W3C: SPARQL 1.1 Query Results JSON Format](https://www.w3.org/TR/sparql11-results-json/): the exact shape of the `bindings` the row schemas parse

---

## Acceptance Criteria

- [ ] All schemas and types from Doc §8.4.1–8.4.5 exist in `src/shared/schemas/` and are exported
- [ ] Validation messages match the copy in the table above and Doc §9.3
- [ ] `SavedArtworkSchema` and `UserProfile` match Doc §5.3 / §5.2 field by field (`savedAt` nullable)
- [ ] `parseRows` drops a malformed row and keeps the rest (checked with a throwaway script or temporary dev screen, not committed)
- [ ] `qidFromUrl`, `yearFromIso` (positive, negative, missing) and `normalizeImageUrl` (`http` → `https`) behave as listed; results pasted into the PR
- [ ] `mergeDetailRows` merges two rows for the same QID into one `ArtworkDetail`
- [ ] No `any`; `pnpm check` passes

---

## B1-03: Curated Data (Movements & Artists)

`batch:B1` `type:fe` `size:M`

## Description

Create the two local data files that ship with the app: the 12 art movements for the picker and about 30 artists for Artist of the Day. They render instantly with no query. Use the verified QIDs from the Wikidata spike (#5); anything the spike could not verify stays marked `// TODO(B7-05)`.

**Reference:** Doc §6.3, §6.4, §6.9, §8.4.5. UI §6.7 (movement table).

---

## Implementation Notes

**`src/shared/data/movements.ts`** exports `MOVEMENTS: Movement[]` in chronological order. No region. Dates are approximate and come from UI §6.7:

| Movement           | Start | End  |
| ------------------ | ----- | ---- |
| Renaissance        | 1400  | 1600 |
| Mannerism          | 1520  | 1600 |
| Baroque            | 1600  | 1750 |
| Rococo             | 1730  | 1780 |
| Neoclassicism      | 1760  | 1850 |
| Romanticism        | 1800  | 1850 |
| Realism            | 1840  | 1880 |
| Impressionism      | 1860  | 1890 |
| Post-Impressionism | 1886  | 1905 |
| Symbolism          | 1880  | 1910 |
| Art Nouveau        | 1890  | 1910 |
| Cubism             | 1907  | 1922 |

**`src/shared/data/artists.ts`** exports `ARTISTS: CuratedArtist[]`. Draft list (edit freely; QIDs, dates and image coverage come from the spike). `occupations` is an array.

| Artist                  | Years       | Movement           | Occupations        |
| ----------------------- | ----------- | ------------------ | ------------------ |
| Claude Monet            | 1840–1926   | Impressionism      | painter            |
| Vincent van Gogh        | 1853–1890   | Post-Impressionism | painter            |
| Johannes Vermeer        | 1632–1675   | Baroque            | painter            |
| Caravaggio              | 1571–1610   | Baroque            | painter            |
| Rembrandt               | 1606–1669   | Baroque            | painter            |
| Leonardo da Vinci       | 1452–1519   | Renaissance        | painter            |
| Michelangelo            | 1475–1564   | Renaissance        | painter, sculptor  |
| Raphael                 | 1483–1520   | Renaissance        | painter            |
| Titian                  | 1488–1576   | Renaissance        | painter            |
| El Greco                | 1541–1614   | Mannerism          | painter            |
| Diego Velázquez         | 1599–1660   | Baroque            | painter            |
| Peter Paul Rubens       | 1577–1640   | Baroque            | painter            |
| Gian Lorenzo Bernini    | 1598–1680   | Baroque            | sculptor           |
| Antoine Watteau         | 1684–1721   | Rococo             | painter            |
| Jean-Honoré Fragonard   | 1732–1806   | Rococo             | painter            |
| Jacques-Louis David     | 1748–1825   | Neoclassicism      | painter            |
| Antonio Canova          | 1757–1822   | Neoclassicism      | sculptor           |
| Francisco Goya          | 1746–1828   | Romanticism        | painter            |
| Eugène Delacroix        | 1798–1863   | Romanticism        | painter            |
| Gustave Courbet         | 1819–1877   | Realism            | painter            |
| Édouard Manet           | 1832–1883   | Realism            | painter            |
| Edgar Degas             | 1834–1917   | Impressionism      | painter            |
| Pierre-Auguste Renoir   | 1841–1919   | Impressionism      | painter            |
| Paul Cézanne            | 1839–1906   | Post-Impressionism | painter            |
| Georges Seurat          | 1859–1891   | Post-Impressionism | painter            |
| Gustav Klimt            | 1862–1918   | Symbolism          | painter            |
| Alphonse Mucha          | 1860–1939   | Art Nouveau        | painter            |
| Pablo Picasso           | 1881–1973   | Cubism             | painter, sculptor  |
| Auguste Rodin           | 1840–1917   | Symbolism          | sculptor           |
| Camille Claudel         | 1864–1943   | Symbolism          | sculptor           |

- Each artist's `movementId` must exist in `MOVEMENTS`; every movement has at least one artist.
- Export small lookups: `getMovementById(id)`, `getArtistById(id)` and `CURATED_MOVEMENT_IDS: Set<Qid>` (used by the `movementId` rule in Doc §6.9).
- Validate both arrays with the schemas from #2 at module load in `__DEV__` and throw a clear error on a bad entry.
- Leave `// TODO(B7-05): final QID verification` on any entry the spike did not confirm.

## Acceptance Criteria

- [ ] `movements.ts` has exactly 12 entries in chronological order with `startYear` / `endYear` and no region
- [ ] `artists.ts` has about 30 entries (mix of painters and sculptors) with `movementId` and an `occupations` array
- [ ] Every artist `movementId` exists in `MOVEMENTS`; every movement is used by at least one artist
- [ ] `getMovementById`, `getArtistById` and `CURATED_MOVEMENT_IDS` are exported
- [ ] Both files pass schema validation in `__DEV__`
- [ ] Unverified QIDs are marked `// TODO(B7-05)`
- [ ] `pnpm check` passes

---

## B1-04: Mock Data Layer & Utilities

`batch:B1` `type:fe` `size:L`

## Description

Build the seam that makes "mocks first, backend later" cheap. Screens will only call hooks; hooks call functions in `features/*/api.ts`. In the frontend batches those functions return fixtures with fake latency and optional failures. In the backend batches only the function bodies change. This issue also adds the pure utilities every screen needs.

**Reference:** Doc §5.5 (`searchTokens`), §6.4 (`artistOfTheDay`), §6.7 (`imageUrl`), §6.10 (formatting helpers), §8.4.4. UI §11 (sample content).

---

## Implementation Notes

**Mock config** (`src/shared/mocks/config.ts`). One env var, `EXPO_PUBLIC_MOCK_MODE`, with values `ok` (default), `slow` (3 s latency), `error` (every call fails), `empty` (lists return no items). Add it to `.env.example`. Default latency 400–800 ms. Restart with `pnpm start:clean` after changing it. Export `mockDelay()` and `mockFail()` helpers. Add a short "Mocks" section to `docs/guides/scripts.md`.

**Fixtures** (`src/shared/mocks/fixtures/`). Written in the **wire format** (SPARQL bindings) and passed through the row schemas from #2, so the same parsing code runs in mock and real mode.
- The 11 artworks from UI §11 (Monet ×4, Van Gogh ×2, Vermeer ×2, Caravaggio, Rodin ×2) with their titles, artists and years. Use clearly fake IDs (`Q9000001`…).
- Images: seeded placeholder URLs (e.g. `https://picsum.photos/seed/<n>/<w>/<h>`) whose width and height match the sample ratios in UI §11. The real ratio is read from `onLoad`, as in production.
- A `makeWorks(artist, count)` generator that repeats the sample works under new IDs, so infinite scroll can be tested with at least 45 items per artist.
- Detail fixtures for the sample artworks (movement, genre, material, collection per UI §7.2, §7.3), including one artwork with no movement and one with all details missing.
- Artist search fixtures (for example "van" returns Van Gogh, Van Dyck, Van Eyck) and an empty-result query.

**API seam** (`src/features/artworks/api.ts`). Final signatures, mock bodies for now, each with `// TODO: wire to Wikidata (B7-xx)`:

| Function                                         | Returns                                    | Wired in |
| ------------------------------------------------ | ------------------------------------------ | -------- |
| `getArtistWorks({ artistId, page })`             | `{ items: ArtworkListItem[], hasMore }`    | #29    |
| `getMovementWorks({ movementId, page })`         | `{ items: ArtworkListItem[], hasMore }`    | #29    |
| `getArtwork(id)`                                 | `ArtworkDetail`                            | #30    |
| `searchAll(query)`                               | `{ artists: ArtistResult[], artworks: ArtworkListItem[] }` | #31 |

`getArtwork` filters `movementIds` to the IDs in `CURATED_MOVEMENT_IDS` (#3). Page size is 20.

**Utilities** (`src/shared/utils/`)

| Util                                   | Behavior                                                                                                                               |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `imageUrl(raw, width)`                 | Forces `https`, appends `?width=<px>` (or `&width=` if the URL already has a query string). Widths: 120 / 400 / 800 / 1200 (Doc §6.7). |
| `searchTokens(title, artist)`          | Lowercase word prefixes, minimum 2 characters, unique (Doc §5.5). Diacritics are stripped so "Velázquez" is searchable as "velazquez".  |
| `searchToken(input)`                   | Normalizes the first word of the user's input the same way, for the `array-contains` query.                                            |
| `artistOfTheDay(date = new Date())`    | `ARTISTS[dayIndex % ARTISTS.length]` using the **local** calendar date (Doc §6.4).                                                      |
| `formatYear`, `formatLifespan`, `formatMovementRange` | As defined in Doc §6.10. No "c." support on artwork years.                                                              |

Expected results to paste into the PR: `searchTokens("Water Lilies", "Claude Monet")` returns the 18 tokens from Doc §5.5; `formatYear(-500)` is `"500 BCE"`; `formatLifespan(1840, 1926)` is `"1840–1926"`.

## Links & Research

**Built on (earlier issues):**
- #2: schemas and parsers the fixtures pass through
- #3: curated artists and movements

**Project docs:**
- Documentation §5.5 (`searchTokens`), §6.4, §6.7, §6.10, §8.4.4
- UI spec §11 (sample artworks)
- Scripts guide (the new "Mocks" section goes here)

**External docs:**
- [Expo: Environment variables](https://docs.expo.dev/guides/environment-variables/): `EXPO_PUBLIC_*` variables are baked in at start; restart with `pnpm start:clean`
- [TanStack Query: Infinite queries](https://tanstack.com/query/v5/docs/framework/react/guides/infinite-queries): the page and `hasNextPage` shape the mock API must match
- [W3C: SPARQL 1.1 Query Results JSON Format](https://www.w3.org/TR/sparql11-results-json/): wire format of the fixtures

---

## Acceptance Criteria

- [ ] `EXPO_PUBLIC_MOCK_MODE` supports `ok`, `slow`, `error`, `empty`; documented in `.env.example` and the scripts guide
- [ ] Fixtures are wire-format bindings parsed by the #2 row schemas (no hand-built app objects)
- [ ] The four API functions exist with their final signatures and a `// TODO: wire to Wikidata (B7-xx)` comment each
- [ ] `getArtistWorks` and `getMovementWorks` paginate 20 items per page with a working `hasMore` over at least 45 items
- [ ] `getArtwork` filters `movementIds` to curated movements; a no-movement and an all-missing artwork exist
- [ ] `searchAll` returns artists and artworks for "van" and nothing for an unmatched query
- [ ] All utilities match the table above; example results are in the PR
- [ ] `pnpm check` passes

---

## B1-05: Wikidata Spike

`batch:B1` `type:chore` `size:M`

## Description

Before the UI depends on Wikidata, find out what it really returns. Verify the QIDs for movements and artists, run the three SPARQL queries, check timeouts and image coverage, and save a few real responses. The result is a short findings file that #3 and the whole B7 batch build on.

**Reference:** Doc §6.1–6.7, §12 (open decisions 1, 2, 3, 6).

---

## Implementation Notes

Work in the Wikidata Query Service (query.wikidata.org) and one Expo Go test. Write the results into `docs/wikidata-spike.md`.

1. **Movement QIDs.** Look up the 12 movements from #3. For each: QID, English label, and the number of paintings and sculptures with an image (`P18`) that match via `P135` on the work, and via the creator.
2. **Artist QIDs.** Do the same for the ~30 artists from #3: QID, label, birth/death years, `P106` occupations, and the count of works with `P170` + `P18` + `P31` painting/sculpture. Flag artists with fewer than 20 works (the feed would end after one page) and propose replacements.
3. **Queries (Doc §6.5).** Run works by artist and works by movement for 3 artists and 3 movements each. Record the execution time and whether `LIMIT 20 OFFSET 0/20/40` stays stable. Compare the movement query **with and without** the creator-movement `UNION` and decide (open decision 3). Run the detail query on 10 artworks, including one with several creators, one with no movement and one with no collection; note how many rows come back.
4. **Search sketch.** Try `wbsearchentities` with "van", "monet", "blue horses". Sketch the classification query with `VALUES ?item { … }` and note its timing. This feeds #31.
5. **Images.** Take 5 `P18` values (include a file name with spaces/special characters). Confirm the `Special:FilePath` URL redirects and loads at `?width=400`. In Expo Go, load one with `expo-image` using the `Api-User-Agent` header and confirm it renders.
6. **Header.** Decide the contact email for `Api-User-Agent: Monetaur/1.0 (student project; <email>)` (open decision 6).
7. **Samples.** Save 3–5 trimmed real responses (artist works, detail, search) to `src/shared/mocks/samples/*.json` for use as schema test data.

## Links & Research

**Built on (earlier issues):**
- #3: the draft movement and artist lists to verify

**Project docs:**
- Documentation §6.1 to §6.7, §12 (decisions 1, 2, 3, 6)
- UI spec §6.7 (movement list)

**External docs:**
- [Wikidata Query Service (try queries here)](https://query.wikidata.org/): run and time every query here first
- [Wikidata Query Service: User Manual (limits, timeouts, etiquette)](https://www.mediawiki.org/wiki/Wikidata_Query_Service/User_Manual): timeouts, limits and etiquette
- [Wikidata: SPARQL tutorial (`VALUES`, `OPTIONAL`, `GROUP_CONCAT`, `SAMPLE`)](https://www.wikidata.org/wiki/Wikidata:SPARQL_tutorial): query patterns used in Doc §6.5
- [Wikidata API: `wbsearchentities`](https://www.wikidata.org/w/api.php?action=help&modules=wbsearchentities): name search used by the search flow
- [Wikimedia: User-Agent policy](https://foundation.wikimedia.org/wiki/Policy:Wikimedia_Foundation_User-Agent_Policy): why the `Api-User-Agent` header is required
- [Commons: `Special:FilePath`](https://commons.wikimedia.org/wiki/Special:FilePath): how Commons image URLs redirect
- [Expo: expo-image](https://docs.expo.dev/versions/latest/sdk/image/): loading an image with custom headers

---

## Acceptance Criteria

- [ ] `docs/wikidata-spike.md` has a verified table of the 12 movements (QID, work counts) and ~30 artists (QID, years, occupations, work count)
- [ ] Any movement or artist that fails (too few works, query timeout) is flagged with a replacement or a "drop" recommendation
- [ ] Execution times for the 3 queries are recorded; the `UNION` decision (open decision 3) is written down
- [ ] The detail query's multi-row behavior is documented with real examples
- [ ] One Commons image loads in Expo Go with the `Api-User-Agent` header
- [ ] The contact email for the header is decided (open decision 6)
- [ ] 3–5 real sample responses are committed to `src/shared/mocks/samples/`
- [ ] Doc §12 open decisions 1–3 and 6 are updated with the spike results

---

## B1-06: Root Layout & Mock Auth

`batch:B1` `type:fe` `size:M`

## Description

Finish the root layout: a mock `AuthProvider`, protected route groups, the splash screen held until fonts and auth are ready, and a persisted QueryClient. Auth is mocked behind the same interface the Firebase version will have, so only the provider body changes in #34.

**Reference:** Doc §3.1, §6.8, §8.3.

---

## Implementation Notes

**Auth seam**
- `src/features/auth/api.ts` exports `signIn(email, password)`, `signUp({ username, email, password })`, `signOut()`, each with `// TODO: wire to Firebase (B8-01)`. They use `mockDelay()` and `MOCK_MODE` from #4.
- The mock keeps an in-memory user list seeded with one user (`claude@giverny.fr`, username `claude.monet`, password `monet1234`) and persists the session in AsyncStorage, which imitates Firebase's session persistence.
- On failure the mock throws errors shaped like Firebase's: `{ code: "auth/invalid-credential" }`, `{ code: "auth/email-already-in-use" }`, `{ code: "auth/network-request-failed" }` (error mode). Mapping to copy is #10.
- The context object and `useAuth()` live in `src/shared/hooks/` (Doc §2.3); the provider lives in `src/features/auth/`, so no feature imports another feature. The value is `{ status: "loading" | "signedIn" | "signedOut", user, signIn, signUp, signOut }`.

**Root layout** (`src/app/_layout.tsx`)
- Provider order: `GestureHandlerRootView` → `HeroUINativeProvider` → persisted `QueryClientProvider` → `AuthProvider`.
- The splash stays visible until `loaded` (fonts) **and** auth is no longer `"loading"`.
- Protected routes with `Stack.Protected` and a `guard` prop: `(auth)` when signed out, `(app)` when signed in. Logging in or out redirects automatically.

**Persisted QueryClient** (Doc §6.8)
- `PersistQueryClientProvider` with the AsyncStorage persister, `maxAge` 7 days, `gcTime` 7 days.
- Only Wikidata queries are persisted: a `shouldDehydrateQuery` filter that accepts keys starting with `artistWorks`, `movementWorks` or `artwork`. `search` and `saved` are never persisted.
- Move the client setup in `src/shared/services/query-client.ts` there. Per-query `staleTime` and retries are set later in #33.

## Links & Research

**Built on (earlier issues):**
- #2: schemas
- #4: `MOCK_MODE`, `mockDelay()`, `mockFail()`

**Project docs:**
- Documentation §3.1, §6.8, §8.3
- Setup history §10, §11
- Firebase guide §3 (`firebase.ts`, session persistence) and §8 (error codes the mock imitates)

**External docs:**
- [Expo Router: Protected routes](https://docs.expo.dev/router/advanced/protected/): `Stack.Protected` and its `guard` prop
- [Expo: SplashScreen](https://docs.expo.dev/versions/latest/sdk/splash-screen/): holding the splash until fonts and auth are ready
- [TanStack Query: `persistQueryClient`](https://tanstack.com/query/v5/docs/framework/react/plugins/persistQueryClient): `PersistQueryClientProvider` and `shouldDehydrateQuery`
- [TanStack Query: `createAsyncStoragePersister`](https://tanstack.com/query/v5/docs/framework/react/plugins/createAsyncStoragePersister): the AsyncStorage persister
- [AsyncStorage docs](https://react-native-async-storage.github.io/async-storage/): storing the mock session
- [Firebase: Auth error codes](https://firebase.google.com/docs/reference/js/auth#autherrorcodes): the codes the mock auth errors copy

---

## Acceptance Criteria

- [ ] App start with no session shows the (blank) login route; with a stored session it shows the (blank) tabs
- [ ] The splash screen hides only after fonts and auth are both resolved
- [ ] `signIn` with the seeded user succeeds; a wrong password rejects with `auth/invalid-credential`; registering an existing email rejects with `auth/email-already-in-use`
- [ ] `EXPO_PUBLIC_MOCK_MODE=error` makes auth calls reject with `auth/network-request-failed`
- [ ] The session survives an app restart
- [ ] `useAuth()` is in `shared/hooks`; `features/` does not import from other features
- [ ] Only `artistWorks`, `movementWorks` and `artwork` queries are persisted (checked by inspecting the AsyncStorage entry)
- [ ] Each mock function carries a `// TODO: wire to Firebase (B8-01)` comment
- [ ] `pnpm check` passes

---

## B1-07: Route Shells & Tab Bar

`batch:B1` `type:fe` `size:M`

## Description

Create every route with a placeholder screen and build the bottom tab bar, so later issues only fill in screens. Navigating between all routes must already work, including the Android back rules.

**Reference:** Doc §2.3, §3.2, §3.3, §3.5, §3.6. UI §3.1, §3.3. Design: Components artboard → tab bar states.

---

## Implementation Notes

- **Routes** (all exist as files, each renders a `View` with the screen name; B2 to B6 replace them): `(auth)/login`, `(auth)/register`, `(app)/(tabs)/index`, `saved`, `profile`, `(app)/artwork/[id]`. Layouts: `(auth)` is a `Stack` without headers; `(app)` is a `Stack` containing `(tabs)` and `artwork/[id]`, no headers.
- **Tab bar** (`(tabs)/_layout.tsx`, `<Tabs />`)
  - Three icon-only tabs: Home (`House`), Saved (`Heart`), Profile (user avatar). No labels, but each has an accessibility label ("Home", "Saved", "Profile").
  - Bar: `background` color, no top border, no shadow, height 56 + bottom safe-area inset, icons 24.
  - **Active** icon filled and `foreground`; **inactive** outline and `muted`. Profile: a 28px circle (placeholder avatar for now, the real DiceBear image comes in #24); active state adds a 2px `foreground` ring with a 2px `background` gap, inactive has no ring.
  - **Filled `House`:** `fill="currentColor"` alone hides the door. Build a small component that fills the house body and draws the door in `background` color, so the door cut-out stays white.
  - Home is the default tab. Use `backBehavior="initialRoute"`, so Android back from Saved or Profile goes to Home (Doc §3.6).
  - The tab bar is hidden on Art View because that route sits in the parent stack.
- **Temporary navigation aids**, marked `// TODO: remove when the real screen lands (B3-01)` and similar: a button on the Home shell that opens `/artwork/Q9000001`, and buttons on the login shell that go to register and to the tabs (via mock `signIn`).
- No `ScreenContainer` yet; it is created in #8.

## Acceptance Criteria

- [ ] All six routes exist and render; typed routes compile (`pnpm typecheck`)
- [ ] Signed out: only `(auth)` routes are reachable; signed in: only `(app)` routes (guard from #6)
- [ ] Tab bar shows three icon-only tabs, 56px + inset, no border or shadow, matching the design's Components artboard
- [ ] Active/inactive states match UI §3.1, including the `House` door cut-out and the avatar ring with its gap
- [ ] Android back: Register → Login, Login exits the app, Saved and Profile → Home, Art View → previous screen
- [ ] The tab bar is hidden on Art View and on the auth screens
- [ ] Every temporary navigation aid has a `// TODO` comment
- [ ] Renders without errors on Android (Expo Go); `pnpm check` passes


---

# B2 · Auth: issues

Milestone: **B2 · Auth**. Labels: `batch:B2`, plus `type:*` and `size:*` as listed per issue.

Screenshots: every UI issue has a **Screenshot** block that names the Claude Design frame to capture. Paste the image where the `<!-- paste -->` marker is.

| ID    | Title                        | Type | Size | Depends on          | Screenshot frame(s)                                  |
| ----- | ---------------------------- | ---- | ---- | ------------------- | ---------------------------------------------------- |
| B2-01 · #8 | Login View                   | fe   | L    | #1, #2, #6, #7 | `Main.dc.html`, `LoginError.dc.html`          |
| B2-02 · #9 | Register View                | fe   | M    | #8               | `Register.dc.html`                                   |
| B2-03 · #10 | Auth Error Mapping           | fe   | S    | #8, #9        | none                                                 |
| B2-04 · #11 | Auth Navigation & Back Rules | fe   | S    | #9               | none                                                 |

---

## B2-01: Login View

`batch:B2` `type:fe` `size:L`

## Description

The Login screen, with its inline error state. This is the first screen of the app, so it also creates the shared building blocks every later screen reuses: `ScreenContainer`, `Logo`, `FormField` (with the password visibility toggle), a form-level error line, and the primary `Button` with its loading and disabled states.

On success the mock `signIn` (#6) changes the auth state and the protected routes switch to the tabs; no manual navigation is needed.

**Screenshot:** 📸 *Needed, two frames.*

1. Frame `Main.dc.html` (Login)

   <!-- paste -->

2. Frame `LoginError.dc.html` (Login · inline error)

   <!-- paste -->

**Reference:** Doc §7.1, §8.2 (buttons, inputs, errors), §8.4.2, §8.4.3, §9.3. UI §4.1, §4.2, §4.18, §5.1, §5.2.

---

## Creates (shared components)

| Component         | Location                                    | Notes                                                                                                                                                                                                  |
| ----------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ScreenContainer` | `src/shared/components/layout/screen-container` | Safe-area insets, `background` color, default horizontal padding `4`. Props: `scrollable`, `centered` (vertically centers content), `padded` (default true). Taps outside inputs dismiss the keyboard (`keyboardShouldPersistTaps="handled"`). No sticky slots: the tab bar is pinned by the navigator and the sticky search strip lives in the Home list (#15). |
| `Logo`            | `src/shared/components/ui/logo`             | Instrument Serif Italic (`font-logo`) with an oversized "M". Prop `size`: `"auth"` (48/52, spacing −0.6, "M" 58 / −1.5) or `"topbar"` (30/34, −0.4, "M" 36 / −1). Art View uses `"topbar"` in #19.   |
| `FormField`       | `src/shared/components/ui/forms/form-field`        | Bridges a TanStack Form field to a HeroUI text field: label, input, helper text, first validation error. Props: `field`, `label`, `placeholder`, `helperText`, `secureToggle`, plus passthrough keyboard props. |
| `FormError`       | `src/shared/components/ui/forms/form-error`        | One line, `caption`, `danger`, centered. Renders nothing when there is no message.                                                                                                                      |
| `Button`          | `src/shared/components/ui/button`           | Wrapper over HeroUI `Button` that sets the project defaults. This issue adds the `primary` variant, `isLoading`, `isDisabled`, `fullWidth` and an optional leading `icon`. Later issues add secondary, ghost and destructive variants. |

## Implementation Notes

- **`Button` (primary).** 48px tall, `full` radius, `typo-button`, `accent` fill, `accent-foreground` label, `accent-pressed` when pressed. Disabled: 40% opacity, not tappable. Loading: label replaced by the HeroUI `Spinner` in the label color, width unchanged, button disabled. Icon (when given) sits 8px before the label.
- **`FormField`** (Doc §8.2, UI §4.2):
  - Label above the field: `caption-strong`, `foreground`, 4px gap.
  - Field: 48px tall, `default` fill, `md` radius, no border, 16px left padding, `body` text, `muted` placeholder.
  - Focused: 2px `foreground` inner outline. Invalid: 2px `danger` inner outline, plus the error in `caption` `danger` under the field, replacing the helper text.
  - `secureToggle`: trailing 44px touch target with a 20px `Eye` (`muted`) to show the password and `EyeOff` (`foreground`) to hide it.
  - **Validation timing** (Doc §8.4.3): `onBlur` first, `onChange` after the field has shown an error (so it clears as soon as it is fixed), `onSubmit` as the final gate. Check the TanStack Form v1 docs for the cleanest way to do this and describe the choice in the PR.
  - Every rule's message comes from the schema (#2); the screen never overrides it.
- **Login screen** (`src/app/(auth)/login.tsx`, logic in `src/features/auth/`). Layout is vertically centered (`ScreenContainer` with `centered`), 16px side padding:
  1. `Logo` (`auth` size), tagline "Your personal art gallery" (`body`, `muted`) 4px below
  2. 32px spacing
  3. **Email** field: label "Email", placeholder "you@example.com", `keyboardType="email-address"`, `autoCapitalize="none"`, `autoComplete="email"`, return key focuses the password field
  4. 16px spacing, **Password** field: label "Password", placeholder "Your password", visibility toggle, `autoComplete="password"`, return key submits
  5. `FormError` line (for non-credential errors, see #10)
  6. 24px spacing, **"Log in"** primary button, full width
  7. 24px spacing, centered `body` text "Don't have an account? **Sign up**" ("Sign up" in `body-strong`) → `/register`
- **Form** uses `LoginSchema` (#2). The submit button reads `canSubmit` and `isSubmitting` from the form. While submitting: button spinner and fields disabled.
- **Inline error state.** On `auth/invalid-credential` the **password** field gets the red outline and the message "Email or password is incorrect." under it (this is what the design shows; Doc §9.3 was updated to match). The error clears as soon as the user edits either field. Link the message to the field for screen readers (`accessibilityHint` or equivalent). Handle only this one code here with `// TODO: replace with mapAuthError (B2-03)`; #10 adds the rest.
- Remove the temporary login navigation aids from #7.
- Keyboard: the button and the "Sign up" link stay reachable with the keyboard open (verify on a real Android device; scroll if needed).

## Acceptance Criteria

- [ ] `ScreenContainer` lives in `src/shared/components/layout/` (exported from `layout/index.ts`); `Logo`, `FormField`, `FormError` and `Button` live in `src/shared/components/ui/` (exported from `ui/index.ts`). All are typed and contain no Login-specific logic
- [ ] Login matches the `Main.dc.html` frame (centered content, logo, tagline, spacing, placeholders)
- [ ] Invalid email or empty password show the schema messages ("Enter a valid email", "Enter your password") after blur, and the message disappears as soon as it is fixed
- [ ] The password toggle switches between hidden and visible and changes `Eye` / `EyeOff`
- [ ] Submitting shows the button spinner, disables the fields and keeps the button width
- [ ] Logging in as the mock user (`claude@giverny.fr`, `monet1234`) leaves Login and shows the tabs
- [ ] A wrong password shows the red outline on the password field and "Email or password is incorrect." under it, matching `LoginError.dc.html`; editing either field clears it
- [ ] "Sign up" opens Register
- [ ] The temporary login navigation aids from #7 are gone
- [ ] Renders without errors on Android with the keyboard open and closed

---

## B2-02: Register View

`batch:B2` `type:fe` `size:M`

## Description

The Register screen with four fields and cross-field validation. On success the mock `signUp` (#6) creates the user and signs in, and the protected routes switch to the tabs.

**Screenshot:** 📸 *Needed.* Frame `Register.dc.html`

<!-- paste -->

**Reference:** Doc §7.2, §8.4.2, §9.3. UI §5.3, §4.19 (back button).

---

## Creates (shared components)

| Component    | Location                                | Notes                                                                                                                                                                                       |
| ------------ | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `BackButton` | `src/shared/components/ui/BackButton`   | 44px touch target with a 24px `ChevronLeft` in `foreground`, 6px edge padding so the icon sits about 16px from the screen edge. Pressed state: circular `default` fill. Calls `router.back()` by default; optional `onPress`. Art View reuses it in #19. |

## Uses

`ScreenContainer` (scrollable), `FormField`, `FormError`, `Button` from #8.

## Implementation Notes

Layout (top to bottom, `ScreenContainer` with `scrollable`, 16px side padding):

1. `BackButton` at the top-left → Login
2. 8px spacing, title "Create your account" (`display`)
3. 24px spacing, fields 16px apart:
   - **Username**: helper "3–20 characters: letters, numbers, _ and ."
   - **Email**: placeholder "you@example.com"
   - **Password**: toggle, placeholder "Create a password", helper "At least 8 characters"
   - **Confirm password**: toggle, placeholder "Repeat your password"
4. `FormError` line
5. 24px spacing, **"Create account"** primary button, full width
6. 24px spacing, centered text "Already have an account? **Log in**" ("Log in" in `body-strong`) → Login

- **Form** uses `RegisterSchema` (#2). `confirmPassword` is revalidated when `password` changes (TanStack Form can listen to another field; check the docs), so the "Passwords don't match" error stays correct while the user edits either field.
- Same validation timing, loading state and keyboard behavior as Login.
- Handle `auth/email-already-in-use` under the email field ("An account with this email already exists.") with `// TODO: replace with mapAuthError (B2-03)`.
- **Hardware back** and both the chevron and the "Log in" link return to Login (Doc §3.6).

## Acceptance Criteria

- [ ] `BackButton` lives in `src/shared/components/ui/`, is typed, contains no Register-specific logic and is exported from `ui/index.ts`
- [ ] Register matches the `Register.dc.html` frame (spacing, helper texts, placeholders, toggles)
- [ ] Username rules show their schema messages; helper text is replaced by the error and returns when it is fixed
- [ ] Mismatching passwords show "Passwords don't match" under Confirm password, and the error clears or reappears when the password field changes
- [ ] Creating an account with a new email leaves Register and shows the tabs
- [ ] Registering with an email that already exists shows "An account with this email already exists." under the email field
- [ ] Chevron, "Log in" and Android back all return to Login
- [ ] The form scrolls with the keyboard open and the submit button is reachable
- [ ] Renders without errors on Android

---

## B2-03: Auth Error Mapping

`batch:B2` `type:fe` `size:S`

## Description

One small utility that turns auth error codes into the copy and the place where the message is shown (a field or the form). Login and Register use it now; Change password and Delete account (B6) use it later. This also adds a `too-many-requests` case to the mock so every message can be tested without a backend.

No screenshot needed; the error states already appear in #8 and #9.

**Reference:** Doc §9.3, §8.4.3 ("Server errors"). Firebase guide §8 (error codes).

---

## Implementation Notes

`src/features/auth/map-auth-error.ts` exports `mapAuthError(error, context)` where `context` is `"login" | "register" | "changePassword" | "deleteAccount"`. It returns `{ target: "email" | "password" | "currentPassword" | "form", message }`.

| Context          | Error code                    | Target            | Message                                          |
| ---------------- | ----------------------------- | ----------------- | ------------------------------------------------ |
| login            | `auth/invalid-credential`     | `password`        | Email or password is incorrect.                  |
| login, register  | `auth/too-many-requests`      | `form`            | Too many attempts. Try again later.              |
| register         | `auth/email-already-in-use`   | `email`           | An account with this email already exists.       |
| any auth form    | `auth/network-request-failed` | `form`            | Couldn't connect. Try again.                     |
| changePassword   | `auth/invalid-credential`     | `currentPassword` | Current password is incorrect.                   |
| changePassword   | network failure               | `form`            | Couldn't update your password. Try again.        |
| deleteAccount    | `auth/invalid-credential`     | `password`        | Password is incorrect.                           |
| deleteAccount    | network failure               | `form`            | Couldn't delete your account. Try again.         |
| any              | unknown code                  | `form`            | Something went wrong. Try again.                 |

- The last row's copy is not in Doc §9.3; add it there.
- Add a helper that applies the result to a TanStack Form (field error or form-level error). Pick the cleanest of the two approaches the library offers and describe it in the PR.
- Replace the two `// TODO: replace with mapAuthError (B2-03)` handlers in Login and Register.
- **Mock:** after 5 failed logins in a row the mock `signIn` rejects with `auth/too-many-requests` (reset on success or app restart).

## Acceptance Criteria

- [ ] `mapAuthError` covers every row of the table; unknown codes fall back to the generic form message
- [ ] Login and Register show every mapped message in the right place (field or form line)
- [ ] The 5th consecutive wrong login shows "Too many attempts. Try again later." above the button
- [ ] `EXPO_PUBLIC_MOCK_MODE=error` shows "Couldn't connect. Try again." on both screens
- [ ] The generic message is added to Doc §9.3
- [ ] No leftover `// TODO: replace with mapAuthError` comments; `pnpm check` passes

---

## B2-04: Auth Navigation & Back Rules

`batch:B2` `type:fe` `size:S`

## Description

Verify and fix navigation between the auth screens and the app, including the Android back button. This is a short pass over what #6, #7, #8 and #9 built, to make sure the stack behaves correctly in every direction.

No screenshot needed.

**Reference:** Doc §3.1, §3.6.

---

## Implementation Notes

Test each case on a real Android device or emulator and fix what is wrong:

| Situation                                    | Expected                                                                  |
| -------------------------------------------- | ------------------------------------------------------------------------- |
| Back on Login (cold start)                   | Exits the app                                                             |
| Login → Sign up → hardware back              | Back to Login                                                             |
| Register → "Log in" link or chevron          | Back to Login (no duplicate Login in the stack)                           |
| Successful login or register, then back      | Exits the app. It must **not** return to Login or Register                |
| Log out (temporary button on a shell is fine), then back | Exits the app. It must **not** return to the tabs                |
| App restart with a stored session            | Opens Home directly, no flash of Login                                    |
| Keyboard open, then back                     | First press closes the keyboard, second navigates                         |

If the protected route switch leaves old screens in the stack, reset the stack on auth change (Doc §3.1).

## Acceptance Criteria

- [ ] Every row in the table behaves as described on Android
- [ ] No Login or Register screen can be reached by back after signing in
- [ ] No tab screen can be reached by back after signing out
- [ ] Opening the app with a stored session never shows Login first
- [ ] Any fix found is described in the PR


---

# B3 · Home: issues

Milestone: **B3 · Home**. Labels: `batch:B3`, plus `type:*` and `size:*` as listed per issue.

Screenshots: each UI issue has a **Screenshot** block naming the Claude Design frame(s) to capture. Paste the image at the `<!-- paste -->` marker.

> **Design frames that are out of date.** Until you edit them, the Home frames still show the old search placeholder ("Search an artwork, artist or art movement"), and the movement frames still show "Search Baroque", "· Europe" and a chip that stays while typing. Follow the spec, not the screenshot. Each affected issue repeats this in one line.

| ID    | Title                                    | Type | Size | Depends on   | Screenshot frame(s)                              |
| ----- | ---------------------------------------- | ---- | ---- | ------------ | ------------------------------------------------ |
| B3-01 · #12 | Home View: Artist of the Day             | fe   | L    | #4, #7, #8 | `Home.dc.html`                            |
| B3-02 · #13 | Home Loading, Error & Empty States       | fe   | M    | #12        | `HomeLoading.dc.html`, `HomeError.dc.html`       |
| B3-03 · #14 | Saving Artworks from the Feed            | fe   | L    | #12        | `HomeSaved.dc.html`, Components artboard         |
| B3-04 · #15 | Search Bar & Hero Collapse           | fe   | L    | #12        | `HomeScrolled.dc.html`, Components artboard      |
| B3-05 · #16 | Movement Mode & Movements Sheet          | fe   | L    | #13, #15 | `HomeMovement.dc.html`, `MovementsSheet.dc.html` |
| B3-06 · #17 | Search Mode                              | fe   | L    | #13, #16 | `HomeSearch.dc.html`, `SearchEmpty.dc.html`      |
| B3-07 · #18 | Home Mode Transitions & Back Rules       | fe   | S    | #16, #17 | none                                             |

**Folder rule used in this batch.** `ArtworkFeedCard` and the artwork query hooks live in `src/features/artworks/`. The header, the Home mode state and the search logic live in `src/features/home/`. The Home route file (`src/app/(app)/(tabs)/index.tsx`) composes both; route files may import from any feature, and features never import each other. Anything two features need goes to `src/shared/`.

---

## B3-01: Home View: Artist of the Day

`batch:B3` `type:fe` `size:L`

## Description

The Home tab in its default state: today's Artist of the Day as the header and a single-column feed of that artist's works, each image shown at its natural aspect ratio. Data comes from the mock API (#4). Tapping a card opens Art View.

This issue builds the Home screen structure and the feed card. Search, saving, and the loading, error and empty states come in the following issues.

**Screenshot:** 📸 *Needed.* Frame `Home.dc.html` (Home · Artist of the Day)

<!-- paste -->

> The frame still shows the old search placeholder. The search bar itself is built in #15; ignore it here.

**Reference:** Doc §6.4, §6.7, §7.3, §8.1 (`AdaptiveHero`, `ArtworkFeedCard`), §9.1 (image failure). UI §4.5, §4.6, §4.12, §6.1.

---

## Creates (shared components)

| Component         | Location                                     | Notes                                                                                                                                                                                            |
| ----------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `AdaptiveHero`  | `src/features/home/components/`              | Renders the header for the current Home mode. Props: `mode`, `scrollY` (shared value, used from #15). This issue implements the **Artist of the Day** mode; #16 and #17 add the others, so type `mode` as the full union now. |
| `ArtworkFeedCard` | `src/features/artworks/components/`          | Full-width image with title and "Artist · Year" below. Props: `artwork`. #14 adds the heart and the double-tap.                                                                                  |

## Implementation Notes

- **Home mode type** (`src/features/home/`): `HomeMode = { kind: "artistOfTheDay" } | { kind: "artist", artistId } | { kind: "movement", movementId } | { kind: "search", query }`. Only `artistOfTheDay` is used in this issue.
- **Header (Artist of the Day).** Padded 16px horizontal and top, 4px between lines: `caption-strong` "ARTIST OF THE DAY" (`muted`, +0.6 letter spacing), the artist name (`display`), then "1840–1926 · Impressionism" (`body`, `muted`, UI §4.12). Artist from `artistOfTheDay()` (#4); lifespan from `formatLifespan`, movement from `movementName`. It renders instantly from local data, with no query and no skeleton.
- **Layout.** Status bar safe area, header, 24px spacing, feed. Leave a `// TODO: SearchBar (B3-04)` gap of 24px + 24px where the search bar will sit.
- **Feed.** FlashList (v2; check its docs for the current props) of `ArtworkFeedCard`s, 32px apart. Data: a `useArtistWorks(artistId)` infinite query in `src/features/artworks/hooks/`, key `["artistWorks", artistId]`, calling `getArtistWorks` from #4. Flatten the pages into one list. Paging itself (loading the next page) is #13; here just render the first page.
- **`ArtworkFeedCard`**
  - Image: `expo-image`, 800px source via `imageUrl(raw, 800)`, `contentFit="contain"`, `cachePolicy="memory-disk"`, `default` placeholder, `md` radius, no border, no shadow.
  - **Aspect ratio:** 4:5 placeholder until `onLoad`, then the real ratio from the image's width and height (Doc §6.7). Keep the dimensions in state; #14 needs them to save.
  - Caption, 8px below the image: title (`subtitle`, max 2 lines), then "Artist · Year" (`caption`, `muted`, 1 line, 2px gap). If the artist or year is missing, show only what exists.
  - Image fails to load: a `default` block at 4:5 with a centered `ImageOff` (24px, `muted`) (Doc §9.1). The card stays tappable.
  - Tap → `router.push({ pathname: "/artwork/[id]", params: { id } })`. Art View itself is #19.
  - Add `// TODO: add Api-User-Agent header to the image source (B7-06)`.
- Remove the temporary Home navigation aid from #7.

## Acceptance Criteria

- [ ] `AdaptiveHero` and `ArtworkFeedCard` live in the folders listed above, are typed, and contain no logic that belongs to another mode or screen
- [ ] The header shows today's curated artist with name, lifespan and movement, instantly, matching `Home.dc.html`
- [ ] The feed shows the first page of mock works, 32px apart, with titles wrapping to 2 lines and an ellipsis after that
- [ ] Images keep their natural aspect ratio and the layout does not jump after load (4:5 placeholder first)
- [ ] A failed image shows the `ImageOff` block
- [ ] Cards with a missing artist or year render without stray separators
- [ ] Tapping a card opens the `/artwork/[id]` route shell
- [ ] The #7 temporary navigation aid on Home is removed
- [ ] Renders without errors on Android

---

## B3-02: Home Loading, Error & Empty States

`batch:B3` `type:fe` `size:M`

## Description

Make the feed behave properly while data is on its way or missing: skeletons on the first load, a spinner while the next page loads, infinite scroll, and the error and empty states. This issue creates the skeleton primitives, `EmptyState` and the ghost button, which most later screens reuse.

**Screenshot:** 📸 *Needed, two frames.*

1. Frame `HomeLoading.dc.html` (Home · Loading)

   <!-- paste -->

2. Frame `HomeError.dc.html` (Home · Error)

   <!-- paste -->

> **Known difference.** `HomeLoading.dc.html` also shows a skeleton for the header. The Artist of the Day header comes from local data and renders instantly (Doc §6.3, §9.2), so **do not build a header skeleton**. Build only the feed skeletons.

**Reference:** Doc §6.5, §9.1, §9.2, §9.3, §8.1 (skeletons, `EmptyState`). UI §4.13, §4.16, §6.4, §6.5.

---

## Creates (shared components)

| Component           | Location                                    | Notes                                                                                                                                                                                         |
| ------------------- | ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Skeleton`          | `src/shared/components/ui/Skeleton`         | `default` fill, subtle pulse. Use the HeroUI `Skeleton` if #1 confirmed it exists; otherwise a small custom one. Props for size and radius.                                                  |
| `FeedCardSkeleton`  | `src/features/artworks/components/`         | Exact shape of `ArtworkFeedCard`: image block (328 × 252 or 328 × 380, 16px radius), title bar (196), meta bar (124), a 24px circle for the heart. Text bars sit inside their real line height. |
| `EmptyState`        | `src/shared/components/ui/EmptyState`       | Centered, 32px side padding, 8px between elements: 48px `muted` icon, title (`title`, 8px extra above), message (`body`, `muted`, max 2 lines), optional ghost action (8px extra above). Props: `icon`, `title`, `message`, `action`. |
| Ghost `Button`      | `src/shared/components/ui/button`           | New variant on the #8 `Button`: transparent, `foreground` label, `default` fill when pressed.                                                                                              |

## Implementation Notes

- **First page loading:** 2 `FeedCardSkeleton`s (the two heights from the design), static or pulsing.
- **Next page:** infinite scroll. Request the next page when the user is within 2 screens of the end (`onEndReachedThreshold`), using `fetchNextPage`, and guard against double requests. While it loads, a centered HeroUI `Spinner` below the last card.
- **First page failed:** `EmptyState` with `CloudOff`, "Couldn't load artworks", "Check your connection and try again.", ghost button "Try again" (refetch). Announced as an alert for screen readers. The header stays visible above it.
- **Next page failed:** an inline row under the feed: "Couldn't load more." with a ghost "Try again" button that retries the page.
- **Empty:** an artist with no works shows `EmptyState` with `ImageOff`, "Nothing here yet", "Check back later." Add this copy to Doc §9.1 (it is not there yet). The movement-specific empty state is added in #16.
- Test every state with `EXPO_PUBLIC_MOCK_MODE` (`slow`, `error`, `empty`) from #4.

## Acceptance Criteria

- [ ] `Skeleton`, `EmptyState` and the ghost `Button` live in `src/shared/components/ui/` and are exported from `ui/index.ts`; `FeedCardSkeleton` is in `features/artworks`
- [ ] With `slow` mode, two feed skeletons show on first load, matching `HomeLoading.dc.html` (without the header skeleton)
- [ ] Scrolling to the end of the 45-item mock feed loads the next page, with a spinner while loading and no duplicate requests
- [ ] With `error` mode, the first load shows the `CloudOff` empty state with "Try again", matching `HomeError.dc.html`; "Try again" reloads
- [ ] A failure on page 2 shows "Couldn't load more." with a working retry and keeps the loaded cards
- [ ] With `empty` mode, the "Nothing here yet" state shows
- [ ] The "Nothing here yet / Check back later." copy is added to Doc §9.1
- [ ] Renders without errors on Android

---

## B3-03: Saving Artworks from the Feed

`batch:B3` `type:fe` `size:L`

## Description

Make the heart work: tap the heart or double-tap the image to save an artwork, with the heart-burst animation and a toast. Saving goes through a mock saved store that has the same interface as the Firebase version, so the heart state is consistent everywhere (feed now, Art View in B4, Saved in B5).

**Screenshot:** 📸 *Needed, two frames.*

1. Frame `HomeSaved.dc.html` (Home · Double-tap to save)

   <!-- paste -->

2. Components artboard, the feed card with both heart states

   <!-- paste -->

> `HomeSaved.dc.html` is also a scrolled state with the sticky search bar; the sticky bar is built in #15.

**Reference:** Doc §5.3, §5.4, §6.9, §8.1 (`HeartButton`, `DoubleTapHeart`), §8.2 (toasts), §8.3. UI §4.6, §4.7, §4.14, §6.3, §10.

---

## Creates (shared components)

| Component        | Location                                     | Notes                                                                                                                                                                        |
| ---------------- | -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `HeartButton`    | `src/shared/components/ui/heart-button`       | 44 × 44 touch target, `Heart` 24px. Outline `foreground` when not saved, filled `accent` when saved. Scale bump 1 → 1.2 → 1 (200 ms) on save. Props: `artwork`, `dimensions` (`{ width, height } \| null`; `null` disables it), `size`, `movementContext`. |
| `DoubleTapHeart` | `src/shared/components/ui/double-tap-heart`  | Gesture wrapper. Double-tap plays the burst and calls `onDoubleTap` (the card saves only if not saved yet). A single tap passes through to its child's `onPress`. Props: `onDoubleTap`, `onPress`, `children`.   |
| Toast            | `src/shared/hooks/use-app-toast.tsx`         | HeroUI's toast provider is already on in `HeroUINativeProvider` (insets set by route in `AppProviders`), plus a `useAppToast()` hook (named to avoid HeroUI's `useToast`) with the project's copy and style.                                          |
| `useSavedIds`    | `src/shared/hooks/use-saved-ids.ts`          | Final interface: `{ savedIds: Set<string>, isSaved(id), save(artwork, dimensions, movementContext?), unsave(id) }` (Doc §8.3). The body is a mock for now. `save` / `unsave` show the toasts themselves.                  |

## Implementation Notes

- **Mock saved store** (`src/shared/mocks/saved-store.ts`): a small module-level store read with `useSyncExternalStore` (no new dependency), persisted in AsyncStorage so saves survive restarts. It holds full `SavedArtwork` snapshots, because the Saved tab (B5) reads from the same store. Mark the module `// TODO: wire to Firestore onSnapshot + writeBatch (B8-02)`.
- **`save()`** builds the snapshot from Doc §5.3: `title`, `artistId`, `artistName`, `year`, `imageUrl` (without width), `imageWidth` / `imageHeight` (from the card's `onLoad`), `movementId` / `movementName`, `searchTokens(title, artistName)` (#4) and `savedAt` (the current time in the mock).
- **`movementId` rule** (Doc §6.9) as a pure util `resolveMovementId(artwork, contextMovementId)` in `src/shared/utils/`: the first of `ArtworkDetail.movementIds` that is curated → the context movement (the selected movement on Home) → the curated artist's `movementId` looked up by `artistId` → `null`. Include 4 example inputs and outputs in the PR.
- **Optimistic update:** the heart changes immediately; on failure it reverts and a toast shows "Couldn't update. Try again." In `errorSave` mock mode, saving and unsaving fail so this can be tested (`error` also fails the feed and login, so there is no heart to tap).
- **Toast** (Doc §8.2, UI §4.14): `toast` background, `accent-foreground` `body-strong` text, 12 × 20px padding, single line, `full` radius, `floating` shadow, 3 s, slides up 16px and fades in (~200 ms). Position 16px above the tab bar on tab screens and 40px from the bottom on Art View (decide by route). Copy: "Saved to your gallery", "Removed from your gallery", "Couldn't update. Try again."
- **Heart burst:** a 96px solid white `Heart` centered over the image, scale 0 → 1.2 → 1 over ~250 ms (ease-out), hold briefly, fade out by ~600 ms. Not interactive. The card's heart fills red at the same moment.
- **Gesture:** use `react-native-gesture-handler` with exclusive double-tap and single-tap gestures. The single tap waits for the double-tap to fail, so opening Art View is delayed by about 250 ms; that is expected. If the artwork is already saved, a double-tap plays the burst but writes nothing and shows no toast.
- **Update `ArtworkFeedCard`** (#12): wrap the image in `DoubleTapHeart`, add the `HeartButton` on the right of the caption row (nudged 10px right so the icon lines up with the screen padding). Saving is disabled until the image has loaded, and for a failed image (Doc §9.1).

## Acceptance Criteria

- [ ] `HeartButton`, `DoubleTapHeart`, the toast setup and `useSavedIds` live where listed, typed, with no feed-specific logic, and are exported from `ui/index.ts` where they are our own components
- [ ] Tapping the heart saves (red, filled, scale bump, toast "Saved to your gallery") and tapping again unsaves (outline, toast "Removed from your gallery")
- [ ] Double-tapping an image saves it with the white heart burst and the toast; a second double-tap only replays the burst
- [ ] A single tap on the image still opens Art View
- [ ] The heart state is identical on every card of the same artwork and survives an app restart
- [ ] In `errorSave` mock mode, a failed save reverts the heart and shows "Couldn't update. Try again."
- [ ] The heart is disabled until the image loads and for a failed image
- [ ] `resolveMovementId` follows Doc §6.9; the examples are in the PR
- [ ] The toast sits 16px above the tab bar on Home (40px from the bottom on Art View, verified in #19)
- [ ] The saved store has a `// TODO: wire to Firestore (B8-02)` comment
- [ ] Renders without errors on Android

---

## B3-04: Search Bar & Hero Collapse

`batch:B3` `type:fe` `size:L`

## Description

Add the search bar to Home and make the header collapse as the feed scrolls: the header text fades and collapses, and the search bar stays pinned at the top in a white strip with the shadow. This issue builds the `SearchBar` component and its text input. The movement chip and the movements sheet come in #16, and live search results in #17.

**Screenshot:** 📸 *Needed, two frames.*

1. Frame `HomeScrolled.dc.html` (Home · Scrolled, sticky search)

   <!-- paste -->

2. Components artboard, the SearchBar variants

   <!-- paste -->

> The frames still show the old placeholder. Use "Search artworks, artists, movements".

**Reference:** Doc §7.3 (hero collapse), §8.1 (`SearchBar`). UI §4.3, §6.2, §10.

---

## Creates (shared components)

| Component   | Location                                  | Notes                                                                                                                                                                                                                         |
| ----------- | ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SearchBar` | `src/shared/components/ui/SearchBar`      | 48px pill, `default` fill, no border, 2px inner padding. Props: `value`, `onChangeText`, `placeholder`, `movement`, `onMovementPress`, `onMovementClear`. Saved reuses it in #22.                                             |

## Implementation Notes

- **Contents, left to right:**
  1. `Layers` button: 44px touch target, 20px icon, accessibility label "Filter by art movement", calls `onMovementPress`.
  2. Movement chip slot: accepts the `movement` prop but does not render a chip yet (#16 adds `Chip`). Leave `// TODO: render movement chip (B3-05)`.
  3. Text input: fills the remaining width, `body` text, `muted` placeholder, ellipsis when too long, return key "search".
  4. Trailing 44px button with a 20px icon: `Search` while empty, `X` (clear) once there is text.
- **Home:** add the bar between the header and the feed, 24px above and 24px below (replacing the #12 gap). Placeholder "Search artworks, artists, movements". The input value lives in Home state; for now `onMovementPress` does nothing (`// TODO: open MovementSheet (B3-05)`).
- **Hero collapse** (Doc §7.3): with a Reanimated scroll handler, the header text fades and collapses over the first 80px of scrolling. Scrolling back to the top restores it. Keep it smooth (UI-thread animation, no JS-thread work per frame).
- **Sticky strip:** once the header has gone, the bar pins to the top of the content area inside a white 64px strip (8px vertical padding). The strip carries the `floating` shadow **only while pinned**; at the top of the list there is no shadow. On Android approximate `0 2px 8px rgba(0,0,0,0.12)` with `elevation`. This is one of only two shadowed elements in the app (the other is the toast).
- `AdaptiveHero` receives `scrollY` (#12 prepared the prop).
- Check FlashList v2's docs for the cleanest way to read the scroll position with Reanimated.

## Acceptance Criteria

- [ ] `SearchBar` lives in `src/shared/components/ui/`, is typed, contains no Home-specific logic and is exported from `ui/index.ts`
- [ ] The bar shows the `Layers` button, the input and the trailing `Search` / `X` icon, matching the Components artboard
- [ ] Typing switches the trailing icon from `Search` to `X`; `X` clears the text
- [ ] Scrolling fades and collapses the header over the first 80px; scrolling back up restores it
- [ ] Once the header is gone, the bar is pinned in a white 64px strip with the shadow; the shadow is absent when the list is at the top
- [ ] The animation stays smooth while scrolling on a real device
- [ ] The placeholder is "Search artworks, artists, movements" and does not truncate at 360dp
- [ ] The chip slot has the `// TODO` comment for #16
- [ ] Renders without errors on Android

---

## B3-05: Movement Mode & Movements Sheet

`batch:B3` `type:fe` `size:L`

## Description

Filter the Home feed by art movement. The `Layers` button opens a bottom sheet with the 12 curated movements; picking one switches Home to **Movement mode**: a movement header, a chip inside the search bar, and a feed of works from that movement. This issue creates the first `BottomSheet` in the app, the movement `Chip`, and the Home mode state.

**Screenshot:** 📸 *Needed, two frames.*

1. Frame `HomeMovement.dc.html` (Home · Movement mode)

   <!-- paste -->

2. Frame `MovementsSheet.dc.html` (Art movements sheet)

   <!-- paste -->

> **Out-of-date design.** Follow the spec, not these frames. The placeholder stays the default text (not "Search Baroque"), the header sub-line is "c. 1600–1750" (no "· Europe"), and typing in the search bar **removes** the chip.

**Reference:** Doc §6.5 (works by movement), §6.9, §7.3, §7.4, §8.1 (`MovementSheet`). UI §4.4, §4.15, §6.6, §6.7.

---

## Creates (shared components)

| Component       | Location                                      | Notes                                                                                                                                                                                         |
| --------------- | --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `MovementSheet` | `src/shared/components/ui/MovementSheet`      | Bottom sheet listing the curated movements. Props: `open`, `selectedId`, `onSelect(id \| null)`, `onClose`. Saved reuses it in #22.                                                          |
| `Chip`          | `src/shared/components/ui/Chip`               | The removable movement pill: 32px, `foreground` fill, white `caption-strong` label, 12px left padding, ending in a 24px circular remove button with a 16px white `X`. Use the HeroUI `Chip` if it can be themed to this; otherwise build it. |

## Implementation Notes

- **Sheet** (Doc §7.4, UI §4.15, §6.7): HeroUI `BottomSheet`. About 728px tall (top about 72px from the top of the screen). White, 24px top radius, 16px side padding, 8px top padding, 32–40px bottom padding. Drag handle: a 32 × 4px `default-pressed` pill, 12–16px above the content. Backdrop `backdrop` (40%) over the whole screen including the status bar and tab bar. Dismiss by swiping down, tapping the backdrop or Android back.
  - Header row (44px): "Art movements" (`title`) on the left, a "Clear" text button (14 Bold) on the right that removes the filter.
  - List of the 12 movements from `movements.ts`, chronological. Each row 52px: name (`body`, fills the width), date range (`caption`, `muted`, plain "1600–1750"), then a 20px slot for the check mark. The selected row's name is `body-strong` with a 20px `Check` in `foreground`. Pressed row: `default-pressed` fill.
  - Add an option to `formatMovementRange` (#4) so the picker gets the plain range and the header gets "c. 1600–1750".
  - Tapping a row selects it and closes the sheet. Tapping the selected row again deselects it.
- **Home mode state** (`src/features/home/use-home-mode.ts`): a small hook with the transitions `selectMovement(id)`, `clearMovement()`, `clearAll()`. #17 adds search and artist transitions and #18 finishes the rules.
- **Movement mode:**
  - Header: `caption-strong` "MOVEMENT" (`muted`), movement name (`display`), "c. 1600–1750" (`body`, `muted`).
  - `SearchBar` now renders the `Chip` (the #15 `// TODO`), keeps the **default placeholder** and the `Layers` button. Removing the chip (✕ on it) returns to Artist of the Day.
  - **Exclusive with search:** picking a movement clears the search text; typing in the bar removes the chip (Doc §7.3). With fewer than 2 characters typed, Home returns to Artist of the Day; search results start with #17.
  - Feed: `useMovementWorks(movementId)`, key `["movementWorks", movementId]`, calling `getMovementWorks`. Same infinite scroll, skeletons and error states as #13. Empty result: `EmptyState` with `ImageOff`, "Nothing here yet", "Try another movement."
  - Feed cards pass the selected movement as `movementContext` to the heart (#14, Doc §6.9).
  - The list scrolls back to the top on every mode change.
- Remove the `// TODO: open MovementSheet (B3-05)` from #15.

## Acceptance Criteria

- [ ] `MovementSheet` and `Chip` live in `src/shared/components/ui/`, are typed, have no Home-specific logic and are exported from `ui/index.ts`
- [ ] The `Layers` button opens the sheet, which matches `MovementsSheet.dc.html` (height, header, "Clear", rows with date ranges, check mark, pressed state)
- [ ] The sheet closes by swiping down, tapping the backdrop and Android back
- [ ] Picking Baroque closes the sheet, shows the "MOVEMENT / Baroque / c. 1600–1750" header, the chip in the search bar and a feed of Baroque works
- [ ] Tapping the selected row, "Clear" or the chip's ✕ returns to Artist of the Day
- [ ] Picking a movement clears any search text; typing removes the chip
- [ ] The placeholder stays "Search artworks, artists, movements" in Movement mode
- [ ] Loading, error and "Nothing here yet" states work in Movement mode (checked with the mock modes)
- [ ] Saving from a Movement-mode card stores the selected movement as `movementId`
- [ ] Renders without errors on Android

---

## B3-06: Search Mode

`batch:B3` `type:fe` `size:L`

## Description

Live search on Home. Typing 2 or more characters switches Home to **Search mode**: a "SEARCH / Results for ‘…’" header, an Artists section and an Artworks section. Tapping an artist enters **Artist mode** with that artist's works. This issue creates `ArtistResultRow` and the debounce hook.

**Screenshot:** 📸 *Needed, two frames.*

1. Frame `HomeSearch.dc.html` (Home · Search mode)

   <!-- paste -->

2. Frame `SearchEmpty.dc.html` (Search · No results)

   <!-- paste -->

> The frames show the old placeholder. The design lists 3 artist rows as an example; the app shows up to 5.

**Reference:** Doc §6.6, §7.3, §8.1 (`ArtistResultRow`), §8.4.1 (`SearchQuery`), §9.1, §9.2, §9.3. UI §4.9, §6.8, §6.9.

---

## Creates (shared components)

| Component         | Location                                       | Notes                                                                                                                                                                                                   |
| ----------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ArtistResultRow` | `src/features/home/components/`                | 64px row: 48px round portrait (or the initial letter on `default`), 12px gap, name (`body-strong`), below it lifespan · occupations (`caption`, `muted`), e.g. "1853–1890 · Painter" or "1475–1564 · Painter · Sculptor". The whole row is tappable. Props: `artist`, `onPress`. |
| `useDebouncedValue` | `src/shared/hooks/`                          | Returns a value after it has been stable for the given delay.                                                                                                                                           |

## Implementation Notes

- **Trigger:** live, debounced 350 ms, a trimmed query of at least 2 characters (`SearchQuery`, #2). No submit button. Below 2 characters Home shows whatever mode it was in without a movement chip (Artist of the Day).
- **Query:** `useSearch(query)` in `src/features/artworks/hooks/`, key `["search", query]`, calling `searchAll` (#4). Pass an `AbortSignal` so a new input cancels the old request (`// TODO: honor the signal in the real search (B7-04)`). Not persisted.
- **Header:** `caption-strong` "SEARCH" (`muted`), then "Results for ‘van’" (`display`, max 2 lines, truncated; use the curly quotes from the design).
- **Content** (one FlashList with mixed item types):
  - **"Artists"** section (`title`), up to 5 `ArtistResultRow`s.
  - **"Artworks"** section (`title`), `ArtworkFeedCard`s. Hearts and double-tap work as in #14.
  - A section with no results is hidden.
- **Loading:** 3 artist-row skeletons + 1 `FeedCardSkeleton` (add `ArtistRowSkeleton`).
- **No results:** `EmptyState` with `SearchX`, "No artworks found", "Try another artist, title or art movement.", ghost button "Clear search" → Artist of the Day.
- **Failed:** `EmptyState` with `CircleAlert`, "Search isn't available right now", ghost "Try again".
- **Artist mode** (tapping an artist row): clears the search text, dismisses the keyboard and shows the header "ARTIST" / name (`display`) / "1853–1890 · Post-Impressionism" (movement only if the artist is curated, found by `artistId`; otherwise just the years). Feed: `useArtistWorks(artistId)` (#12). `AdaptiveHero` gains the Artist and Search modes. Extend `use-home-mode` with `startSearch(query)` and `selectArtist(id)`.
- Keep the exclusive rule from #16: typing removes a movement chip.

## Acceptance Criteria

- [ ] `ArtistResultRow` lives in `features/home`, `useDebouncedValue` in `shared/hooks`; both typed and free of unrelated logic
- [ ] Typing 2+ characters shows the Search header and results after about 350 ms, without pressing anything; typing 1 character does nothing
- [ ] Searching "van" shows the Artists section (up to 5 rows) and the Artworks section, matching `HomeSearch.dc.html`
- [ ] A section with no results is hidden; no matches shows the "No artworks found" state with "Clear search"
- [ ] The loading state shows 3 artist skeletons and 1 feed-card skeleton
- [ ] In `error` mock mode the search shows "Search isn't available right now" with a working "Try again"
- [ ] Tapping an artist clears the search, closes the keyboard and shows the Artist header and that artist's feed
- [ ] The ✕ in the search bar clears the text and returns to Artist of the Day
- [ ] Typing while a movement chip is shown removes the chip
- [ ] Renders without errors on Android

---

## B3-07: Home Mode Transitions & Back Rules

`batch:B3` `type:fe` `size:S`

## Description

A final pass that checks every way Home can change mode and fixes the Android back button. No new UI. This also makes sure Home keeps its mode and scroll position when the user opens Art View and comes back.

No screenshot needed.

**Reference:** Doc §3.6, §7.3 ("Mode rules"). UI §3.3.

---

## Implementation Notes

- **Back on Home** (Doc §3.6): if an artist, movement or search is active, Android back resets to Artist of the Day; otherwise back exits the app. Handle it with `BackHandler`, active only while Home is focused (clean up on blur).
- Check and fix each transition. Every mode change scrolls the list to the top and clears the keyboard when relevant.

| From                    | Action                                    | To                                                       |
| ----------------------- | ----------------------------------------- | -------------------------------------------------------- |
| Artist of the Day       | Pick a movement                           | Movement                                                 |
| Artist of the Day       | Type 2+ characters                        | Search                                                   |
| Movement                | Type in the search bar                    | Chip removed; Artist of the Day, then Search at 2+ chars |
| Movement                | Pick another movement                     | Movement (new one)                                       |
| Movement                | ✕ on the chip, "Clear", or reselect       | Artist of the Day                                        |
| Search                  | Tap an artist row                         | Artist (search text cleared)                             |
| Search                  | ✕ in the bar, or empty the input          | Artist of the Day                                        |
| Search                  | Pick a movement                           | Movement (search text cleared)                           |
| Any non-default mode    | Android back                              | Artist of the Day                                        |
| Artist of the Day       | Android back                              | Exits the app                                            |
| Any mode                | Open Art View, then back                  | Same mode, same scroll position                          |
| Any mode                | Switch to another tab and back            | Same mode (Home is not reset)                            |
| Movements sheet open    | Android back                              | Closes the sheet only                                    |
| Keyboard open           | Android back                              | Closes the keyboard first                                |

## Acceptance Criteria

- [ ] Every row of the table behaves as described on Android
- [ ] Android back never exits the app while a non-default mode is active
- [ ] Returning from Art View keeps the mode, the search text and the scroll position
- [ ] The back handler is removed when Home loses focus (back on Saved and Profile still goes to Home, #7)
- [ ] Any fix is described in the PR


---

# B4 · Art View: issues

Milestone: **B4 · Art View**. Labels: `batch:B4`, plus `type:*` and `size:*` as listed per issue.

Screenshots: each UI issue has a **Screenshot** block naming the Claude Design frame(s) to capture. Paste the image at the `<!-- paste -->` marker.

| ID    | Title                                 | Type | Size | Depends on          | Screenshot frame(s)                         |
| ----- | ------------------------------------- | ---- | ---- | ------------------- | ------------------------------------------- |
| B4-01 · #19 | Art View: Top Bar, Image & Save       | fe   | M    | #8, #9, #14 | `ArtView.dc.html`, `ArtViewSaved.dc.html`   |
| B4-02 · #20 | Art View: Details, Loading & Errors   | fe   | M    | #19, #13        | `ArtViewLoading.dc.html`                    |

Art View is pushed over the tabs from three places: a feed card (Home, built in B3), a search result (#17) and a Saved pin (#21). It is a pure stack screen, so the tab bar is hidden (#7).

---

## B4-01: Art View: Top Bar, Image & Save

`batch:B4` `type:fe` `size:M`

## Description

The top part of the Art View screen: the top bar with the back button and logo, the full-width artwork image, the Save / Saved button and the title block (title, artist, year). Everything here is known from the list item the user tapped, so it shows instantly. The details list (movement, genre, material, held at) is built in #20.

**Screenshot:** 📸 *Needed, two frames.*

1. Frame `ArtView.dc.html` (Art View · Not saved)

   <!-- paste -->

2. Frame `ArtViewSaved.dc.html` (Art View · Saved + toast)

   <!-- paste -->

> The details list in these frames is built in #20; ignore it here. The top bar replaces the floating back button from the first brief (the design wins, Doc §7.5).

**Reference:** Doc §3.2, §6.7, §6.9, §7.5, §8.1, §8.3, §9.1. UI §4.1, §4.14, §4.18, §4.19, §7.1–7.3.

---

## Creates (shared components)

| Component          | Location                                  | Notes                                                                                                                                       |
| ------------------ | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Secondary `Button` | `src/shared/components/ui/button`         | New variant on the #8 `Button`: `default` fill, `foreground` label, `default-pressed` when pressed. Used for the "Saved" state.            |
| `ArtViewTopBar`    | `src/features/artworks/components/`       | 56px bar below the status bar: `BackButton` on the left, `Logo` (`topbar` size) absolutely centered. Kept feature-local because only Art View has a top bar. |

## Uses

`ScreenContainer`, `Logo`, primary `Button` (#8), `BackButton` (#9), `useSavedIds`, toast (#14), `resolveMovementId` (#14).

## Implementation Notes

- **Route:** `src/app/(app)/artwork/[id].tsx`. Validate `id` with `Qid` (#2); an invalid id shows the generic error `EmptyState` from #13 ("Couldn't load artworks" copy does not fit here, use `CircleAlert`, "Artwork not found", ghost "Go back").
- **Layout** (top to bottom, scrollable, `ScreenContainer` with `padded={false}`; apply the 16px side padding to the content below the image yourself):
  1. Status bar safe area
  2. `ArtViewTopBar`: 56px, `background`, no shadow, no border. Back button 44px with a 24px `ChevronLeft` (about 16px from the edge), logo centered. The back button never overlays the image.
  3. **Image:** full width (360dp, edge to edge), `md` radius, natural aspect ratio, directly below the bar. `expo-image`, `contentFit="contain"`, `cachePolicy="memory-disk"`, 1200px source via `imageUrl(raw, 1200)`.
  4. 16px spacing
  5. **Save / Saved button:** full width, 48px, 16px side padding
  6. 24px spacing
  7. **Title block** (16px side padding): title (`title`, wraps, no line limit), artist (`body-strong`), year (`body`, `muted`). Show only what exists.
  8. Space for the details list (#20) and 32px bottom padding plus the safe-area inset.
- **Image ratio:** same approach as `ArtworkFeedCard` (#12): a 4:5 placeholder until `onLoad`, then the real ratio. Keep the loaded width and height in state; the Save button needs them. Extract the shared "image with natural ratio, placeholder and failure state" into `src/shared/components/ui/ArtworkImage` and use it in both places (extract it from `ArtworkFeedCard`, do not duplicate). A failed image shows the `ImageOff` block, as in Doc §9.1.
- **Save button:**
  - Not saved: **primary** variant, outline `Heart` (20px) + "Save".
  - Saved: **secondary** variant, filled `accent` `Heart` (20px) + "Saved" (`foreground`). Tapping it unsaves, and the button returns to primary "Save".
  - Reads from `useSavedIds` (Doc §8.3), so it always matches the heart in the feed.
  - Disabled until the image has loaded, and for a failed image (Doc §9.1).
  - `save()` gets the image dimensions and the resolved `movementId`: `resolveMovementId` with the detail's `movementIds` if the details have loaded (#20), otherwise the `movementContext` that came with the seed (see #20), otherwise `null` (Doc §6.9).
- **Toast:** the same toasts as in #14, positioned **40px from the bottom** on this route (the #14 position switch lands here; verify it).
- **Back:** chevron and Android back return to the previous screen, keeping its scroll position and Home mode (Doc §3.6, #18).
- Title, artist and year come from the seed (#20). Until #20 lands, read them from route params or a temporary `getArtwork` call and mark it `// TODO: replace with seeded data (B4-02)`.

## Acceptance Criteria

- [ ] `ArtworkImage` and the secondary `Button` variant live in `src/shared/components/ui/`, are typed, and are exported from `ui/index.ts`; `ArtworkFeedCard` now uses `ArtworkImage` too
- [ ] The top bar has the back button on the left and the logo centered, 56px, with no shadow, matching the frames
- [ ] The image is 360dp wide, edge to edge, natural ratio, `md` radius, with the 4:5 placeholder first and the `ImageOff` block on failure
- [ ] "Save" (primary, outline heart) saves; the button becomes "Saved" (secondary, filled red heart) and shows the toast; tapping again unsaves
- [ ] The button state matches the heart on the feed card for the same artwork, before and after an app restart
- [ ] The button is disabled until the image loads and for a failed image
- [ ] The toast sits 40px from the bottom on this screen
- [ ] A tall portrait image scrolls the screen and nothing is cut off
- [ ] Back (chevron and Android) returns to the previous screen with its scroll position and mode intact
- [ ] Renders without errors on Android

---

## B4-02: Art View: Details, Loading & Errors

`batch:B4` `type:fe` `size:M`

## Description

The details list under the title block: Movement, Genre, Material and Held at. This issue also connects Art View to the data layer: the details come from the artwork detail query (mock for now), while title, artist, image and the Save button appear instantly from the item the user tapped. It covers the loading skeletons, the error state and the data hand-off from the feed, search results and Saved.

**Screenshot:** 📸 *Needed.* Frame `ArtViewLoading.dc.html` (Art View · Loading details)

<!-- paste -->

> The design has **no frame for the details error state**. Build it from the spec below.

**Reference:** Doc §6.5 (artwork detail), §6.8 (caching, seeding), §6.9, §7.5, §9.1, §9.2, §9.3. UI §4.11, §4.16, §7.4.

---

## Creates (shared components)

| Component            | Location                                 | Notes                                                                                                                                                      |
| -------------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `DetailRow`          | `src/features/artworks/components/`      | Label (`caption-strong`, `muted`) above value (`body`, `foreground`), 2px gap. Returns `null` when the value is empty. Props: `label`, `value`.              |
| `DetailRowSkeleton`  | `src/features/artworks/components/`      | Label bar (48–64 × 12) above a value bar (104–212 × 14), spaced like the real rows. Uses `Skeleton` (#13).                                                 |

## Uses

`Skeleton`, `EmptyState` and ghost `Button` (#13), `getArtwork` (#4).

## Implementation Notes

- **Hook:** `useArtwork(id)` in `src/features/artworks/hooks/`, key `["artwork", id]`, calling `getArtwork` (#4). It returns `ArtworkDetail` with `movementIds` already filtered to curated movements.
- **Seeding** (Doc §6.8). Opening Art View must not wait for the detail query:
  - Add `seedArtwork(item: ArtworkListItem, movementContext?: Qid | null)` in `src/features/artworks/seed.ts`: a small module-level `Map` keyed by QID. Every screen that opens Art View calls it right before `router.push`: the feed card (#12, passes the Home movement context from #16), search results (#17) and Saved pins (#21).
  - `useArtwork` uses the seed as `placeholderData` (shaped as a `ArtworkDetail` with empty detail fields), so title, artist, year and image render instantly while the details load. #19 reads the title block and the Save button from `useArtwork`, so there is one source.
  - **Saved pins:** add `savedToListItem(saved: SavedArtwork): ArtworkListItem` in `src/shared/utils/` for the mapping. Its `movementId` becomes the seed's `movementContext`, so saving or unsaving from Art View keeps the same movement.
  - **No seed** (for example a direct link or a cleared cache): there is no title yet, so show skeletons for the title block and the image block as well as the details, until the query returns. If it fails, show the error state below for the whole screen.
- **Details list** (Doc §7.5), 16px apart, no dividers, hidden rows when empty: **Movement**, **Genre**, **Material**, **Held at**. Values come from `movements`, `genres`, `materials`, `collections`. If every row is empty, hide the whole list (Doc §9.1). Use `// TODO: wire to Wikidata (B7-03)` where the mock `getArtwork` is called.
- **Movement fallback:** if the artwork has no movement of its own, the real query falls back to the creator's movement (Doc §6.5). In mock mode, apply it by looking up the artist in `artists.ts` by `artistId` and showing the curated `movementName`. Mark `// TODO: replace with the creator-movement query (B7-03)`.
- **Loading:** 4 `DetailRowSkeleton`s until the query resolves (Doc §9.2).
- **Error:** the details list is replaced by "Couldn't load details." (`body`, `muted`) with a ghost "Try again" button that refetches. The image, title block and Save button stay usable (Doc §7.5, §9.3).
- **Save with details loaded:** now that `movementIds` is available, `HeartButton` and the Save button pass it to `resolveMovementId` (#14). Replace the #19 temporary `// TODO` with the final logic.
- Wire the three entry points: update `ArtworkFeedCard` (and the search result card) to call `seedArtwork` before navigating. Leave a `// TODO: call seedArtwork from MasonryPin (B5-01)` for Saved.
- Test with `EXPO_PUBLIC_MOCK_MODE` (`slow`, `error`) from #4, plus the fixtures for an artwork with no movement and one with all details missing.

## Acceptance Criteria

- [ ] `DetailRow` and `DetailRowSkeleton` live in `src/features/artworks/components/`, are typed and contain no screen logic
- [ ] Opening an artwork from a feed card shows its image, title, artist, year and Save button instantly, with 4 detail skeletons below until the details load, matching `ArtViewLoading.dc.html`
- [ ] When loaded, the four rows show with the sample values; rows with no value are hidden; when all are empty, the list is hidden
- [ ] The artwork with no movement shows its creator's curated movement in mock mode
- [ ] In `error` mock mode the list is replaced by "Couldn't load details." with a working "Try again", and the image and Save button still work
- [ ] Opening Art View without a seed shows skeletons for the title block and image block, then the content, or the error state
- [ ] Opening from a search result and from the feed both use `seedArtwork`; Saved is marked with a `// TODO` for #21
- [ ] `savedToListItem` maps a `SavedArtwork` to an `ArtworkListItem` and keeps its `movementId` as the seed context
- [ ] Saving from Art View after the details load stores a curated `movementId` from `movementIds`
- [ ] The `// TODO: wire to Wikidata (B7-03)` comments are in place
- [ ] Renders without errors on Android


---

# B5 · Saved: issues

Milestone: **B5 · Saved**. Labels: `batch:B5`, plus `type:*` and `size:*` as listed per issue.

Screenshots: each UI issue has a **Screenshot** block naming the Claude Design frame(s) to capture. Paste the image at the `<!-- paste -->` marker.

| ID    | Title                               | Type | Size | Depends on          | Screenshot frame(s)                         |
| ----- | ----------------------------------- | ---- | ---- | ------------------- | ------------------------------------------- |
| B5-01 · #21 | Saved View: Masonry & Count         | fe   | L    | #14, #20        | `Saved.dc.html`                             |
| B5-02 · #22 | Saved Search & Movement Filter      | fe   | M    | #21, #15, #16 | none (see note)                             |
| B5-03 · #23 | Saved Loading, Empty & Error States | fe   | M    | #21, #22        | `SavedLoading.dc.html`, `SavedEmpty.dc.html` |

**Data seam.** Like Home, Saved only calls a hook. `useSavedArtworks({ movementId, token })` in `src/features/saved/hooks/` is an infinite query (key `["saved", uid, movementId, token]`, `staleTime` 0, page size 20) that calls `getSavedArtworks` in `src/features/saved/api.ts`. In the frontend batches that function reads the mock saved store from #14; in #36 only its body changes to the Firestore queries (Doc §5.5).

---

## B5-01: Saved View: Masonry & Count

`batch:B5` `type:fe` `size:L`

## Description

The Saved tab in its default state: the "Saved" title with a live count and a two-column masonry of everything the user saved, newest first, each pin shown at its stored aspect ratio. Tapping a pin opens Art View. Search, the movement filter and the loading, empty and error states come in the next two issues.

**Screenshot:** 📸 *Needed.* Frame `Saved.dc.html` (Saved · Masonry)

<!-- paste -->

> The frame shows the search bar; it is built in #22. The frame's pins are placeholder colors with the real aspect ratios.

**Reference:** Doc §5.3, §5.5, §7.6, §8.1 (`MasonryPin`). UI §4.8, §4.12, §8.1.

---

## Creates (shared components)

| Component    | Location                                   | Notes                                                                                                                                                                                              |
| ------------ | ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `MasonryPin` | `src/features/saved/components/`           | Image at its stored ratio (`imageWidth` / `imageHeight`), column width, `md` radius, 400px source. Below, 8px gap: title (`caption-strong`, 1 line, ellipsis), artist (`caption`, `muted`, 1 line, ellipsis). Tap opens Art View. Props: `saved`. |

## Uses

`ScreenContainer`, page-hero styling from `AdaptiveHero` (#12), `ArtworkImage` (#19), `useSavedIds` (#14), `seedArtwork` and `savedToListItem` (#20).

## Implementation Notes

- **Route:** `src/app/(app)/(tabs)/saved.tsx`; logic and components in `src/features/saved/`. Remove the #7 placeholder.
- **Layout** (top to bottom, status bar safe area first):
  1. **Page hero**, 16px side and top padding, 4px between lines: "Saved" (`display`), then the count (`body`, `muted`): "24 artworks" / "1 artwork". The count is `savedIds.size` from `useSavedIds`, so it is live and costs no query (Doc §5.5). Saved has no mode, so build it as a small `PageHero` in `src/shared/components/ui/` (title and optional sub-line) rather than reusing `AdaptiveHero`; do not refactor `AdaptiveHero`.
  2. 24px spacing, the search bar (#22) with a `// TODO: SearchBar (B5-02)` gap of 48px + 24px
  3. **Masonry:** FlashList v2 with `masonry`, 2 columns of 160px, 8px column gutter, 16px vertical gap between pins, 16px screen padding. Pins go into the shorter column (check FlashList's masonry props in the current docs).
- **Aspect ratio:** `imageWidth` and `imageHeight` come with every saved document (Doc §5.3), so the pin has its final height before the image loads and nothing jumps. Use `expo-image` with `contentFit="contain"`, `cachePolicy="memory-disk"`, a `default` placeholder and `imageUrl(imageUrl, 400)`. A failed image shows the `ImageOff` block at the stored ratio.
- **Data:** `useSavedArtworks({})` pages of 20, flattened. Validate every item with `SavedArtworkSchema` (#2) in the mock `getSavedArtworks` too, so a malformed item is dropped rather than crashing. The mock reads the saved store from #14, sorted by `savedAt` descending, sliced into pages of 20 with a working `hasMore`.
- **Infinite scroll:** request the next page within 2 screens of the end, with a centered `Spinner` below the masonry while loading (Doc §7.6). Seed the mock with at least 45 saved items using a small dev helper (`// TODO: remove with the mocks (B9-01)`) so paging can be tested.
- **Freshness:** the list refetches after every save or unsave, from any screen (Doc §5.5). In the mock, the store notifies subscribers and the hook invalidates `["saved"]`. Mark `// TODO: invalidate after writeBatch (B8-02)`.
- **Tap:** call `seedArtwork(savedToListItem(saved), saved.movementId)` and push `/artwork/[id]`. Replace the #20 `// TODO: call seedArtwork from MasonryPin (B5-01)`. Art View shows the Saved state ("Saved" button, filled heart) because it reads `useSavedIds`.
- **Unsaving** happens on Art View (pins have no heart). On return, the pin has already disappeared and the count has dropped.
- **Scroll:** the hero scrolls away with the list. The Saved tab does not pin the search bar (Doc §7.6 only requires it for Home); leave it in the normal flow.

## Acceptance Criteria

- [ ] `MasonryPin` lives in `src/features/saved/components/` and `PageHero` in `src/shared/components/ui/`, both typed, free of unrelated logic; `PageHero` is exported from `ui/index.ts`
- [ ] The title and live count show: "0 artworks", "1 artwork", "24 artworks"; the count changes as soon as something is saved or unsaved elsewhere
- [ ] The masonry has 2 columns of 160px, 8px gutter and 16px vertical gap, pins fill the shorter column, and the layout matches `Saved.dc.html`
- [ ] Pins keep their stored aspect ratio and nothing shifts while images load; a failed image shows the `ImageOff` block
- [ ] Scrolling to the end loads the next 20 items with a spinner and no duplicate requests (checked with 45+ saved items)
- [ ] Tapping a pin opens Art View with title, image and the "Saved" button instantly
- [ ] Unsaving in Art View and going back removes the pin and lowers the count
- [ ] Newest saved items come first
- [ ] The saved store reads carry `// TODO` comments for #35 and #36
- [ ] Renders without errors on Android

---

## B5-02: Saved Search & Movement Filter

`batch:B5` `type:fe` `size:M`

## Description

Make the search bar on Saved work. Typing filters the saved artworks by title or artist, and the `Layers` button filters them by movement. Unlike Home, the two **combine** on Saved. This reuses the `SearchBar`, `Chip` and `MovementSheet` built for Home and adds the filtering logic against the mock store, shaped exactly like the Firestore queries so #36 only swaps the function body.

No dedicated frame exists for a filtered Saved screen. For the screenshot, use the SearchBar part of the Components artboard (the "Search your saved artworks" placeholder), or skip it.

**Reference:** Doc §5.5, §5.6, §7.4, §7.6, §8.4.1 (`SearchQuery`). UI §4.3, §4.4, §8.1.

---

## Uses

`SearchBar` (#15), `Chip` and `MovementSheet` (#16), `useDebouncedValue` (#17), `searchToken` and `searchTokens` (#4), `SearchQuery` (#2).

## Implementation Notes

- **Search bar** under the hero, 24px below it and 24px above the masonry (replaces the #21 gap). Placeholder "Search your saved artworks". `Layers` opens the same `MovementSheet`; the selected movement shows as the `Chip`, and the ✕ on the chip clears it. State (text, movement) lives in `src/features/saved/` and is local to the screen.
- **Search and movement combine** (the Home rule that typing removes the chip does **not** apply here).
- **Trigger:** debounced 350 ms, at least 2 characters (`SearchQuery`). Below 2 characters the text is ignored and the unfiltered list shows.
- **Filtering** in the mock `getSavedArtworks({ movementId, token, page })`, written to mirror the Firestore query table in Doc §5.5:

  | State             | Mock behavior                                                                             |
  | ----------------- | ----------------------------------------------------------------------------------------- |
  | Default           | all items, `savedAt` descending                                                           |
  | Movement          | items whose `movementId` equals the selected movement                                      |
  | Search            | items whose `searchTokens` contains `searchToken(firstWord)`                              |
  | Movement + search | both conditions                                                                           |

  Words after the first are filtered **client-side** on the returned page by checking that every extra word is a prefix of a token (`searchTokens`), as in Doc §5.5. Search is accent-insensitive through `searchToken` (#4).
- **Movement with no `movementId`:** items saved with `movementId: null` (not under a curated movement, Doc §6.9) appear in the unfiltered list and in search, but never under a movement filter. Note this in the PR.
- **Query key** includes both filters, so every combination caches separately (Doc §6.8). Changing a filter scrolls the list to the top.
- **Count in the hero** stays the **total** saved count (`savedIds.size`), not the filtered count. Mention it in the PR.
- The `Chip` and sheet "Clear" behave as on Home (#16). The sheet shows the same 12 movements even if none of the saved items use one.
- Mark the mock with `// TODO: wire to Firestore queries (B8-03)`.

## Acceptance Criteria

- [ ] The Saved screen shows the search bar with "Search your saved artworks", the `Layers` button and the trailing `Search` / `X` icon
- [ ] Typing 2+ characters filters by title or artist after about 350 ms; "monet" finds Monet works and "velazquez" also finds "Velázquez"
- [ ] A multi-word search ("water lilies") returns only items matching every word
- [ ] Picking a movement shows the chip and filters the list; the sheet's "Clear", reselecting and the chip's ✕ remove it
- [ ] Movement and search work together; typing does not remove the chip
- [ ] Items without a curated movement never show under a movement filter but still show unfiltered and in search
- [ ] The hero count stays the total saved count while filtering
- [ ] Changing a filter scrolls to the top and resets paging
- [ ] The mock has a `// TODO: wire to Firestore queries (B8-03)` comment
- [ ] Renders without errors on Android

---

## B5-03: Saved Loading, Empty & Error States

`batch:B5` `type:fe` `size:M`

## Description

Make the Saved screen handle everything that can go wrong or be empty: skeletons while it loads, the empty gallery, a search or filter with no results, and a failed query. The empty gallery state sends the user to Home.

**Screenshot:** 📸 *Needed, two frames.*

1. Frame `SavedLoading.dc.html` (Saved · Loading)

   <!-- paste -->

2. Frame `SavedEmpty.dc.html` (Saved · Empty)

   <!-- paste -->

> The design has **no frames** for "no results" and the error state. Build them from the spec below.

**Reference:** Doc §7.6, §9.1, §9.2, §9.3, §8.1 (skeletons, `EmptyState`). UI §4.13, §4.16, §8.2, §8.3.

---

## Creates (shared components)

| Component             | Location                              | Notes                                                                                                                                                  |
| --------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `MasonryPinSkeleton`  | `src/features/saved/components/`      | Exact shape of `MasonryPin`: an image block of a given height (16px radius) and two caption bars (title 96–128, artist 68–88). Uses `Skeleton` (#13). |

## Uses

`Skeleton`, `EmptyState`, ghost `Button` (#13), `useSavedIds` (#14).

## Implementation Notes

- **Loading (first page):** the real "Saved" title, the search bar, and **6 `MasonryPinSkeleton`s** with varied heights, 3 per column: left 200, 136, 232; right 148, 240, 168 (UI §8.2). The count shows a 92px skeleton bar **only while the saved ids have not resolved yet**. Add `isReady` to the `useSavedIds` interface (#14; true immediately in the mock, true after the first `onSnapshot` in #35). Reuse the skeletons for any filter change that triggers a fresh first page.
- **Empty collection** (`savedIds.size === 0`): the hero ("Saved" / "0 artworks"), **no search bar** (nothing to search), and an `EmptyState` vertically centered in the remaining space: `Heart` 48px outline, "Your gallery is empty", "Tap the heart on any artwork to save it here.", ghost button "Explore artworks" → Home (`router.navigate` to the Home tab; it must keep Home's mode, #18).
- **No results** (the collection has items but the search or movement gives none): the search bar and chip stay; `EmptyState` with `SearchX`, "No saved artworks found", "Try another title, artist or movement.". Add a ghost "Clear filters" action that clears text and movement. This copy is not in Doc §9.1 for the action; add "Clear filters" there.
- **Error** (first page failed): `EmptyState` with `CircleAlert`, "Couldn't load your gallery", ghost "Try again" (refetch). Keep the hero and search bar. A failure on a later page shows the inline "Couldn't load more." row from #13, with retry.
- **Last item unsaved while on Saved:** this cannot happen on the tab itself (unsaving is on Art View), but returning from Art View after unsaving the last item must switch to the empty-collection state without a flash of the old pin. Also, if the collection becomes empty while filters are active, show the empty-collection state and hide the search bar.
- Test with `EXPO_PUBLIC_MOCK_MODE` (`slow`, `error`, `empty`) from #4; for `empty`, clear the dev-seeded items from #21.

## Acceptance Criteria

- [ ] `MasonryPinSkeleton` lives in `src/features/saved/components/`, typed, and matches the pin's shape
- [ ] In `slow` mock mode, 6 skeletons show in two columns with the heights above, matching `SavedLoading.dc.html`; the count bar only shows while the ids are unresolved
- [ ] With no saved items, the screen matches `SavedEmpty.dc.html`: "0 artworks", no search bar, centered heart state, and "Explore artworks" goes to Home
- [ ] A search or movement with no matches shows "No saved artworks found" with a working "Clear filters", and keeps the search bar
- [ ] In `error` mock mode, the first load shows "Couldn't load your gallery" with a working "Try again"; a page-2 failure shows "Couldn't load more." and keeps the loaded pins
- [ ] Unsaving the last artwork in Art View and going back shows the empty state with no flash of the old pin
- [ ] `isReady` is added to `useSavedIds` and documented in the interface
- [ ] "Clear filters" is added to Doc §9.1
- [ ] Renders without errors on Android


---

# B6 · Profile & FE Review: issues

Milestone: **B6 · Profile & FE Review**. Labels: `batch:B6`, plus `type:*` and `size:*` as listed per issue.

Screenshots: each UI issue has a **Screenshot** block naming the Claude Design frame to capture. Paste the image at the `<!-- paste -->` marker.

| ID    | Title                               | Type  | Size | Depends on                | Screenshot frame(s)         |
| ----- | ----------------------------------- | ----- | ---- | ------------------------- | --------------------------- |
| B6-01 · #24 | Profile View                        | fe    | M    | #6, #7, #8, #14 | `Profile.dc.html`           |
| B6-02 · #25 | Change Password Sheet               | fe    | M    | #24, #10              | `ChangePassword.dc.html`    |
| B6-03 · #26 | Delete Account Sheet                | fe    | M    | #25                     | `DeleteAccount.dc.html`     |
| B6-04 · #27 | FE Review & Mock Smoke Test         | chore | M    | B2 to #26               | none                        |

After #27 the whole frontend works on mocks. B7 and B8 then replace the function bodies behind the seams.

---

## B6-01: Profile View

`batch:B6` `type:fe` `size:M`

## Description

The Profile tab: the user's avatar, username and email, a settings list with "Change password" and "Log out", and a separate red "Delete account" row. This issue also makes the avatar real: it fixes the DiceBear API version (the style is `lorelei`), and replaces the placeholder avatar in the tab bar.

"Change password" and "Delete account" open sheets that are built in #25 and #26. Here they only have the row and a `// TODO`.

**Screenshot:** 📸 *Needed.* Frame `Profile.dc.html` (Profile)

<!-- paste -->

> The frame uses a drawn avatar on a light blue background (`#B6E3F4`) as a stand-in for the DiceBear one.

**Reference:** Doc §3.3, §5.2, §5.4 (log out), §7.7, §8.1 (`SettingsRow`), §9.2, §12 (decision 4). UI §3.1, §4.10, §4.17, §9.1.

---

## Creates (shared components)

| Component     | Location                                | Notes                                                                                                                                                                                                                     |
| ------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SettingsRow` | `src/shared/components/ui/SettingsRow`  | 56px row, 16px side padding: 20px icon, 16px gap, label (`body-strong`) filling the width, optional 20px `ChevronRight` (`muted`). `destructive` variant: icon and label in `danger`, no chevron. Pressed: `default` fill. Props: `icon`, `label`, `onPress`, `destructive`, `chevron`. |
| `Avatar`      | `src/shared/components/ui/Avatar`       | Round DiceBear image (`expo-image`) with a `default` background while loading. Props: `profile` (or `style` and `seed`), `size`. Sizes: 28 (tab bar), 96 (Profile). Use the HeroUI `Avatar` if #1 confirmed it can be themed to this; otherwise build it. |

## Implementation Notes

- **DiceBear.** The style is decided: **`lorelei`**. Confirm the current API version on the DiceBear docs (expected `9.x`) and write it in Doc §7.7 to close open decision 4. Add `avatarUrl(style, seed, size)` in `src/shared/utils/`: `https://api.dicebear.com/<version>/<style>/png?seed=<seed>&size=192&backgroundColor=b6e3f4` (PNG, so `expo-image` renders it simply; the background matches the design). Use `size=192` everywhere, so one image is cached for both the tab bar and the Profile.
- **Random seed.** Add `generateAvatarSeed()` in `src/shared/utils/` and use it in the mock `signUp` (#6) so every mock user gets `avatarStyle` and `avatarSeed`. Add both fields to the seeded mock user too (Doc §5.2). #34 uses the same helper.
- **Profile data.** `useProfile()` in `src/features/profile/hooks/` returns the `UserProfile` (#2) for the signed-in user: `username`, `email`, `avatarStyle`, `avatarSeed`. In the mock it reads the auth user from #6. Mark `// TODO: read users/{uid} (B8-01)`.
- **Layout** (`src/app/(app)/(tabs)/profile.tsx`, logic in `src/features/profile/`, 16px side padding):
  1. Status bar safe area, then **40px**
  2. Avatar, 96px, centered
  3. 16px spacing, username (`display`, centered)
  4. 4px spacing, email (`body`, `muted`, centered)
  5. 32px spacing, **settings group** (full-width rows, no card): `KeyRound` "Change password" (with chevron), then a 1px `border` divider inset 52px (lines up with the label), then `LogOut` "Log out" (no chevron). Dividers go **between rows only**.
  6. 24px spacing, a separate row: `Trash2` "Delete account", `destructive`.
- **Log out:** signs out immediately, with no confirmation. Call the mock `signOut` (#6), then `queryClient.clear()` (Doc §5.4). The protected routes send the user to Login. Remove the temporary logout button from #11. `// TODO: wire to Firebase signOut (B8-06)`.
- **Per-user mock data.** Key the mock saved store (#14) by user id, so logging out and signing in as a different mock user never shows the first user's saves. This is a small change in `saved-store.ts`.
- **Loading:** an avatar circle and two text-line skeletons while the profile is unresolved (Doc §9.2). In the mock it resolves at once; the skeleton exists for the Firestore version.
- **Tab bar:** replace the placeholder avatar from #7 with `Avatar` at 28px, keeping the active ring (2px `foreground` with a 2px gap).
- The rows open nothing yet: `// TODO: open ChangePasswordSheet (B6-02)` and `// TODO: open DeleteAccountSheet (B6-03)`.

## Acceptance Criteria

- [ ] `SettingsRow` and `Avatar` live in `src/shared/components/ui/`, are typed, have no Profile-specific logic and are exported from `ui/index.ts`
- [ ] The DiceBear API version is confirmed for the `lorelei` style, and Doc §7.7 and open decision 4 are updated
- [ ] Profile matches `Profile.dc.html`: 96px avatar, username, email, settings group with the inset divider, and the separate red "Delete account" row, with 40px top spacing
- [ ] The avatar loads from DiceBear with the light blue background and the same image shows in the tab bar (28px, ring when active)
- [ ] A user created through Register has a random avatar seed; the seeded mock user has one too
- [ ] "Log out" signs out immediately, clears the query cache, lands on Login and the tab bar is gone; signing in as another mock user shows no saves from the first
- [ ] The two sheet rows carry `// TODO` comments for #25 and #26
- [ ] The skeleton (avatar circle and two lines) exists for the unresolved profile state
- [ ] The Firebase seams carry `// TODO` comments (#34, #39)
- [ ] Renders without errors on Android

---

## B6-02: Change Password Sheet

`batch:B6` `type:fe` `size:M`

## Description

A bottom sheet with three password fields, opened from the "Change password" row. On success the sheet closes and a toast confirms it. This is the first sheet with a form, so this issue extracts the shared sheet shell from `MovementSheet` and reuses it, then Delete account (#26) and any later sheet build on it.

**Screenshot:** 📸 *Needed.* Frame `ChangePassword.dc.html` (Change password sheet)

<!-- paste -->

> The frame shows the "New password" field focused with its text visible. That is just one state of the field; it is not a special mode.

**Reference:** Doc §3.4, §5.4 (change password), §7.8, §8.2 (sheet padding), §8.4.2, §9.3. UI §4.15, §9.2.

---

## Creates (shared components)

| Component    | Location                              | Notes                                                                                                                                                                                                                                                                                         |
| ------------ | ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AppSheet`   | `src/shared/components/ui/AppSheet`   | The shared bottom-sheet shell, **extracted from `MovementSheet` (#16)**: HeroUI `BottomSheet`, white, 24px top radius, 16px side padding, 8px top padding, 32–40px bottom padding, drag handle (32 × 4px `default-pressed` pill, 12–16px above the content), `backdrop` over the whole screen. Props: `open`, `onClose`, `dismissible` (default true), `keyboardAware`, `children`. When `dismissible` is false, swipe-down, backdrop tap and Android back do nothing. |

## Uses

`FormField` with `secureToggle`, `FormError` and primary `Button` (#8), toast (#14), `mapAuthError` (#10), `SettingsRow` (#24).

## Implementation Notes

- **Extract `AppSheet`** from `MovementSheet` and make `MovementSheet` use it; its look and behavior must not change (check #16 again). Check the HeroUI `BottomSheet` docs for the keyboard-aware behavior (inputs must stay visible when the keyboard opens).
- **Sheet contents** (`src/features/profile/components/ChangePasswordSheet.tsx`):
  1. Drag handle
  2. Title "Change password" (`title`)
  3. 24px spacing, fields 16px apart, each with a visibility toggle: **Current password**, **New password** (helper "At least 8 characters"), **Confirm new password** (placeholder "Repeat the new password")
  4. `FormError` line
  5. 24px spacing, **"Update password"** primary button, full width
  6. Bottom padding of 32–40px
- **Form** uses `ChangePasswordSchema` (#2): new password at least 8 characters, confirmation must match ("Passwords don't match"), and the new password must differ from the current ("Choose a different password"). Same validation timing as the other forms (#8).
- **Submit:** add `changePassword(currentPassword, newPassword)` to `src/features/auth/api.ts`. The mock checks the current password against the mock user, then stores the new one. It uses `mockDelay()` and the failure toggle from #4. `// TODO: wire to reauthenticateWithCredential + updatePassword (B8-04)`.
- **Errors** through `mapAuthError(error, "changePassword")` (#10): a wrong current password shows "Current password is incorrect." under the **current** password field; a network failure shows "Couldn't update your password. Try again." above the button.
- **While submitting:** the button shows its spinner, the fields are disabled and the sheet is **not dismissible** (`dismissible={false}`).
- **On success:** the sheet closes, the form resets (`form.reset()`, also whenever the sheet closes for any reason), and the toast "Password updated" shows (#14). The user stays on Profile.
- Wire the "Change password" row from #24 to open the sheet and remove its `// TODO`.
- Verify the sheet with the keyboard open on a real Android device: all three fields and the button must be reachable.

## Acceptance Criteria

- [ ] `AppSheet` lives in `src/shared/components/ui/`, is typed and exported from `ui/index.ts`; `MovementSheet` now uses it and looks and behaves as before
- [ ] The "Change password" row opens the sheet, which matches `ChangePassword.dc.html` (title, three fields with toggles, helper, button, padding)
- [ ] Short, mismatching or identical passwords show their schema messages on the right fields
- [ ] A wrong current password shows "Current password is incorrect." under that field
- [ ] A correct submit closes the sheet, resets the form, shows "Password updated", and the new password works for the next mock login
- [ ] In `error` mock mode, "Couldn't update your password. Try again." shows above the button
- [ ] While submitting, the sheet cannot be dismissed by swipe, backdrop or Android back
- [ ] Closing the sheet and reopening it shows empty fields and no old errors
- [ ] The mock `changePassword` carries a `// TODO` comment for #37
- [ ] The fields and button stay reachable with the keyboard open on Android

---

## B6-03: Delete Account Sheet

`batch:B6` `type:fe` `size:M`

## Description

A bottom sheet that permanently deletes the account after the user enters their password. It is the most dangerous action in the app, so the button stays disabled until a password is typed, and the sheet cannot be dismissed while the deletion runs. After deletion the user lands on Login with a toast.

**Screenshot:** 📸 *Needed.* Frame `DeleteAccount.dc.html` (Delete account sheet)

<!-- paste -->

**Reference:** Doc §3.4, §5.8 (hard delete), §7.9, §8.2 (buttons, toasts), §8.4.2, §9.3. UI §4.1, §4.15, §9.3.

---

## Creates (shared components)

| Component            | Location                              | Notes                                                                                                                            |
| -------------------- | ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Destructive `Button` | `src/shared/components/ui/button`     | New variant on the `Button`: `danger` fill, `accent-foreground` label, `accent-pressed` when pressed. Same loading and disabled states. |

## Uses

`AppSheet` (#25), `FormField` with `secureToggle`, `FormError`, primary and ghost `Button`, toast (#14), `mapAuthError` (#10), `SettingsRow` (#24).

## Implementation Notes

- **Sheet contents** (`src/features/profile/components/DeleteAccountSheet.tsx`, on `AppSheet`):
  1. Drag handle
  2. Title "Delete your account?" (`title`, `danger`)
  3. 8px spacing, description (`body`, `muted`, max 3 lines): "This permanently deletes your account and all your saved artworks. This cannot be undone."
  4. 24px spacing, **password** field with a visibility toggle. The design shows "Enter your password to confirm" as the **placeholder**; make `label` optional on `FormField` (#8) and use an accessibility label "Password" instead of a visible label.
  5. `FormError` line
  6. 24px spacing, **"Delete account"** destructive button, full width, **disabled until the password field is not empty**, spinner while deleting
  7. 8px spacing, **"Cancel"** ghost button, full width, closes the sheet
  8. Bottom padding of 32–40px
  - For screen readers the sheet is announced as an alert dialog.
- **Form** uses `DeleteAccountSchema` (#2).
- **Mock deletion**, in the order of Doc §5.8 (so the real version only swaps the calls): add `deleteAccount(password)` to `src/features/auth/api.ts`:
  1. Check the password against the mock user (reauthentication)
  2. Delete that user's saved artworks from the mock saved store (#14)
  3. Delete the mock user document
  4. Delete the mock auth user and its stored session
  5. `queryClient.clear()` and remove the persisted query cache from AsyncStorage (#6)
  6. The protected routes send the user to Login; **then** show the toast "Your account was deleted." The toast provider is at the root (#14), so it survives the route change.
  - `// TODO: wire to reauthenticateWithCredential, batched deletes and deleteUser (B8-05)`.
- **Errors** via `mapAuthError(error, "deleteAccount")` (#10): a wrong password shows "Password is incorrect." under the field; a network failure shows "Couldn't delete your account. Try again." above the button. The user stays signed in with their data intact if step 1 fails.
- **While deleting:** fields disabled, spinner on the button, and the sheet is **not dismissible** (`dismissible={false}`), including "Cancel".
- **Unmount safety:** Profile unmounts when the auth state flips to signed out, so make sure no state updates happen on the sheet afterward (no warnings in the log).
- Wire the "Delete account" row from #24 to open the sheet and remove its `// TODO`.
- Test with a second mock user (register one first) so the seeded user is not lost.

## Acceptance Criteria

- [ ] The destructive `Button` variant lives in `src/shared/components/ui/button` and is typed
- [ ] The sheet matches `DeleteAccount.dc.html`: red title, warning, password field with the placeholder text, destructive and ghost buttons
- [ ] "Delete account" is disabled while the password is empty
- [ ] A wrong password shows "Password is incorrect." under the field and nothing is deleted
- [ ] A correct password deletes the mock user and their saves, lands on Login and shows "Your account was deleted."; logging in with those credentials now fails
- [ ] Registering the same email again afterward works and starts with an empty Saved tab
- [ ] In `error` mock mode, "Couldn't delete your account. Try again." shows and the user stays signed in
- [ ] While deleting, the sheet cannot be dismissed by swipe, backdrop, Android back or "Cancel"
- [ ] "Cancel" closes the sheet and the next open shows an empty field
- [ ] No state-update warnings appear after the redirect
- [ ] The `// TODO` for #38 is in place
- [ ] Renders without errors on Android

---

## B6-04: FE Review & Mock Smoke Test

`batch:B6` `type:chore` `size:M`

## Description

The last step of the frontend phase. Before the backend is connected, check the whole app against the finished design and the docs, run every flow on mock data, and fix what is off. Anything wrong now is cheaper to fix than after B7 and B8 add real data. This issue changes things that are found; it adds no new features.

No screenshot needed. Use the Claude Design canvas side by side with the app.

**Reference:** Doc §3.6, §4, §9; UI §2 to §10.

---

## Implementation Notes

**1. Screen-by-screen visual pass** against the design frames, on a real Android device at 360 × 800 (and one smaller and one larger screen). Check spacing, typography tokens, radii, icon sizes and colors. Fix differences in the code, or note them in the PR if the design is the thing that is wrong.

| Area            | Frames to compare                                                                                          |
| --------------- | ---------------------------------------------------------------------------------------------------------- |
| Auth            | `Main`, `LoginError`, `Register`                                                                           |
| Home            | `Home`, `HomeScrolled`, `HomeSaved`, `HomeLoading`, `HomeError`, `HomeMovement`, `MovementsSheet`, `HomeSearch`, `SearchEmpty` |
| Art View        | `ArtView`, `ArtViewSaved`, `ArtViewLoading`                                                                |
| Saved           | `Saved`, `SavedLoading`, `SavedEmpty`                                                                      |
| Profile         | `Profile`, `ChangePassword`, `DeleteAccount`                                                               |
| Components      | the Components artboard (colors, buttons, inputs, search bar, tab bar, toast, rows, skeletons)             |

**2. Mock smoke test.** Run each flow in `ok`, then re-run the starred ones in `slow`, `error` and `empty` (`EXPO_PUBLIC_MOCK_MODE`, #4):

| #  | Flow                                                                                                    | Modes tested     |
| -- | ------------------------------------------------------------------------------------------------------- | ---------------- |
| 1  | Cold start signed out → Login → wrong password → right password → Home                                  | ok, error        |
| 2  | Register a new user → Home (empty Saved) → log out → log back in                                        | ok, error        |
| 3  | Home feed: scroll through 45+ items, pull pages, hero collapse and pinned search bar                    | ok, slow*, error*, empty* |
| 4  | Home: pick a movement, clear it, search "van", tap an artist, back to Artist of the Day                  | ok, slow*, error*, empty* |
| 5  | Save with the heart and with a double-tap; unsave in Art View; hearts match everywhere                  | ok, error*       |
| 6  | Art View from a feed card, a search result and a Saved pin; details loading and error                   | ok, slow*, error* |
| 7  | Saved: 45+ items, search, movement filter, both together, no results, empty collection                  | ok, slow*, error*, empty* |
| 8  | Profile: change password (right and wrong current), log out, delete account (right and wrong password)  | ok, error*       |
| 9  | Android back from every screen (Doc §3.6) and with a sheet or the keyboard open                         | ok               |
| 10 | App restart in the middle of each tab: session, saves and the persisted caches survive                  | ok               |

**3. Doc and copy sync.** Make sure Doc §9.1 and §9.3 contain every message the issues added: "Nothing here yet / Check back later.", "Artwork not found", "Clear filters", and the generic auth fallback "Something went wrong. Try again.". Check the three design tweaks (placeholder, "· Europe", chip removal) are done in the design file, or remove the "design is out of date" notes from the B3 issues.

**4. Code hygiene (light).** Run `pnpm check`, `pnpm deps:check`, `pnpm doctor` and `pnpm build:android`. No `any`, no unused exports, no feature importing another feature. Leave every `// TODO: wire to ...` comment in place (#41 removes the mocks); list them with `grep` in the PR so B7 and B8 can tick them off.

**5. Findings list.** Put every difference you found in the PR as a checklist: fixed, intentionally different, or moved to B9.

## Links & Research

**Built on (earlier issues):**
- #8 to #11 (auth)
- #12 to #18 (Home)
- #19, #20 (Art View)
- #21 to #23 (Saved)
- #24 to #26 (Profile)
- #4: the mock modes used in the smoke test

**Project docs:**
- Documentation §3.6, §4, §9
- UI spec §2 to §10 and the design canvas
- Scripts guide (`check`, `deps:check`, `doctor`, `build:android`)

**External docs:**
- [Expo CLI: `expo install --check` and related commands](https://docs.expo.dev/more/expo-cli/): what `expo install --check` and `expo doctor` verify
- [Expo: Using ESLint](https://docs.expo.dev/guides/using-eslint/): how `pnpm lint` is wired in Expo

---

## Acceptance Criteria

- [ ] Every frame in the table has been compared with the running app; differences are fixed or listed in the PR
- [ ] All 10 smoke-test flows pass in `ok` mode; the starred modes show the correct loading, error and empty states
- [ ] Android back behaves as in Doc §3.6 on every screen, with a sheet open and with the keyboard open
- [ ] Doc §9.1 and §9.3 contain every new message listed above
- [ ] The design file is updated for the three tweaks, or the out-of-date notes are removed from the issues
- [ ] `pnpm check`, `pnpm deps:check`, `pnpm doctor` and `pnpm build:android` pass
- [ ] The full list of `// TODO: wire to ...` comments is in the PR, grouped by B7 and B8 issue
- [ ] No console errors or warnings during the smoke test (or each one is explained in the PR)


---

# B7 · Backend: Wikidata: issues

Milestone: **B7 · Backend: Wikidata**. Labels: `batch:B7`, `type:be`, plus `size:*` as listed per issue.

These issues replace the mock bodies behind the seam from #4 with real Wikidata and Wikimedia Commons calls. **No screens change.** The UI, hooks, schemas and query keys stay as they are; only `src/features/artworks/api.ts`, the new `src/shared/services/wikidata.ts` and a few helpers are touched. No screenshots are needed.

**Source switch.** #28 adds `EXPO_PUBLIC_WIKIDATA_SOURCE` (`mock` or `live`). It defaults to `mock` while B7 is in progress, so the app keeps working between issues, and #33 flips the default to `live`. It is independent of `EXPO_PUBLIC_MOCK_MODE` (auth and saves stay mocked until B8). #41 removes the mock branches.

**Suggested order:** #28, then #32 (it only needs the spike), then #29, #30, #31 and #33.

| ID    | Title                                   | Type | Size | Depends on                  |
| ----- | --------------------------------------- | ---- | ---- | --------------------------- |
| B7-01 · #28 | Wikidata Client                         | be   | M    | #2, #5                |
| B7-02 · #29 | Artist & Movement Works Queries         | be   | L    | #28, #32                |
| B7-03 · #30 | Artwork Detail Query                    | be   | M    | #28, #20                |
| B7-04 · #31 | Search Flow                             | be   | L    | #28, #17                |
| B7-05 · #32 | Verified Curated Data                   | be   | M    | #3, #5                |
| B7-06 · #33 | Cache Rules & Commons Images            | be   | M    | #29, #30, #31         |

---

## B7-01: Wikidata Client

`batch:B7` `type:be` `size:M`

## Description

Create the small fetch layer every other issue in this batch uses: `sparql()` for the Wikidata Query Service and `searchEntities()` for name search, both sending the identifying header Wikimedia requires, with timeouts, retries, cancellation and Zod validation of the response. After this issue, any query can be run with one call and fails in a predictable way.

**Reference:** Doc §6.1 (endpoints and header), §6.8 (retries), §8.4.4 (response schemas), §9.3. Spike results (`docs/wikidata-spike.md`, #5) for the header, contact email and timings.

---

## Implementation Notes

`src/shared/services/wikidata.ts` (Doc §2.3):

- **`sparql(query, { signal })`** → `GET https://query.wikidata.org/sparql?format=json&query=<encodeURIComponent(query)>`, validated with `SparqlResponseSchema` (#2), returning the raw bindings array. **`searchEntities(term, { signal })`** → `GET https://www.wikidata.org/w/api.php?action=wbsearchentities&search=<q>&language=en&uselang=en&type=item&limit=20&format=json`, validated with `WbSearchResponseSchema`, returning `{ id, label, description }[]`.
- **Header.** Send `Api-User-Agent: Monetaur/1.0 (student project; <contact email>)` with the email decided in #5 (open decision 6). Also send `Accept: application/sparql-results+json` for SPARQL. If the spike showed that `User-Agent` can be set on Android and is preferred, send it too and describe what you found in the PR. Put the header in one exported constant, because #33 reuses it for images.
- **Timeout and cancellation.** 20 s timeout per request, combined with the caller's `AbortSignal` (TanStack Query passes one). A cancelled request must reject with an abort error that callers can ignore.
- **Retries** (Doc §6.8): up to 2 retries with a short backoff, for network errors, timeouts, `5xx` and `429`. For `429` honor `Retry-After` (cap it at 5 s). **Do not retry** other `4xx` (a bad query will not get better). Query errors from the service (`400` with a SPARQL message) are `http` errors.
- **Errors.** Throw a `WikidataError` with `kind: "network" | "timeout" | "http" | "parse"`, `status?` and a short message. Screens only need "failed", but #42 uses the kind for offline handling.
- **Safe interpolation.** Export `qidValues(ids: string[])` that validates each id with `Qid` (#2) and returns the `VALUES` body, so no query is ever built from unchecked input. The query builders in #29 to #31 must use it.
- **Dev logging** (`__DEV__` only): one line per request with the name, duration, row count and retry count.
- **Source switch.** Add `EXPO_PUBLIC_WIKIDATA_SOURCE` (`mock` | `live`, default `mock`) to the mock config from #4 and to `.env.example`. Add a short note to the "Mocks" section of `docs/guides/scripts.md`.
- Check that Expo Go on Android can reach both hosts (the spike did one image; confirm the API calls too).

## Links & Research

**Built on (earlier issues):**
- #2: `SparqlResponseSchema`, `WbSearchResponseSchema`, `parseRows`
- #4: mock config the source switch extends
- #5: confirmed header, contact email and timings

**Project docs:**
- Documentation §2.3, §6.1, §6.8, §8.4.4, §9.3
- `docs/wikidata-spike.md`

**External docs:**
- [Wikidata Query Service: User Manual (limits, timeouts, etiquette)](https://www.mediawiki.org/wiki/Wikidata_Query_Service/User_Manual): rate limits, `429` and timeouts
- [Wikimedia: User-Agent policy](https://foundation.wikimedia.org/wiki/Policy:Wikimedia_Foundation_User-Agent_Policy): what the identifying header must contain
- [MDN: AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController): combining a timeout with the caller's signal
- [MDN: Retry-After header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Retry-After): format of the `Retry-After` value
- [TanStack Query: Query retries](https://tanstack.com/query/v5/docs/framework/react/guides/query-retries): how the query layer retries (avoid retrying twice)
- [TanStack Query: Query cancellation](https://tanstack.com/query/v5/docs/framework/react/guides/query-cancellation): where the `signal` comes from

---

## Acceptance Criteria

- [ ] `sparql()` and `searchEntities()` return validated data for a trivial query and for "monet", on a real Android device in Expo Go
- [ ] Every request carries the `Api-User-Agent` header with the real contact email
- [ ] A request that takes longer than 20 s rejects with a `timeout` error; an aborted request rejects with an abort error that does not log as a failure
- [ ] `5xx`, `429` and network errors retry up to 2 times; a `400` is not retried; `Retry-After` is honored (checked by mocking the fetch in a throwaway script, results in the PR)
- [ ] `qidValues` rejects anything that is not a QID
- [ ] `EXPO_PUBLIC_WIKIDATA_SOURCE` exists, defaults to `mock`, and is documented
- [ ] No `any`; `pnpm check` passes

---

## B7-02: Artist & Movement Works Queries

`batch:B7` `type:be` `size:L`

## Description

Replace the mock bodies of `getArtistWorks` and `getMovementWorks` (#4) with the real SPARQL queries and paging. After this issue, the Home feed shows real artworks for the Artist of the Day, a picked artist and a picked movement, with infinite scroll that keeps working for as long as Wikidata has works.

**Reference:** Doc §6.5 (works by artist, works by movement), §6.7 (images), §8.4.4. Spike results for query timings and the `UNION` decision (open decision 3). Replaces the `// TODO: wire to Wikidata (B7-02)` comments.

---

## Implementation Notes

- **Query builders** as pure functions in `src/features/artworks/queries.ts` (`buildArtistWorksQuery(artistId, page)`, `buildMovementWorksQuery(movementId, page)`), using the Doc §6.5 queries with the ids inserted through `qidValues` (#28). Both select `?artistId` (Doc §6.5 was patched for this). Keep the stable `ORDER BY ?work`, `LIMIT 20` and `OFFSET page * 20`.
- **Movement query:** use the variant the spike decided on (with or without the creator-movement `UNION`). If the `UNION` stays and a movement is slow, the spike's note says what to do; write the choice in a comment above the query.
- **`hasMore` must come from the raw rows**, not from the parsed ones. A page of 20 bindings where 3 are dropped by `parseRows` is still "a full page", so `hasMore` is `rawBindings.length === 20`. Otherwise one malformed row would end the feed early.
- **Parsing:** the row schemas from #2 turn bindings into `ArtworkListItem`s (`qidFromUrl`, `yearFromIso`, `normalizeImageUrl`). Rows that fail are dropped, never thrown.
- **Duplicates:** `GROUP BY ?work` removes most, but paging can still repeat an item across pages. De-duplicate by id when the pages are flattened in `useArtistWorks` and `useMovementWorks`.
- **Signal:** pass the query's `AbortSignal` through, so leaving Home cancels the request.
- **Behavior to check on a real device:** the first page of each of the 30 curated artists loads within a reasonable time (the spike lists the slow ones), 3 pages in a row load without repeats, and each of the 12 movements returns works (or is dropped in #32).
- Keep the mock bodies behind `EXPO_PUBLIC_WIKIDATA_SOURCE=mock` (#28).

## Links & Research

**Built on (earlier issues):**
- #4: the `getArtistWorks` / `getMovementWorks` signatures
- #2: list row schemas
- #12, #13: feed hook and its loading, error and empty states
- #16: Movement mode
- #28: client
- #32: verified QIDs
- #5: timings and the `UNION` decision

**Project docs:**
- Documentation §6.5, §6.7
- `docs/wikidata-spike.md`

**External docs:**
- [Wikidata: SPARQL tutorial (`VALUES`, `OPTIONAL`, `GROUP_CONCAT`, `SAMPLE`)](https://www.wikidata.org/wiki/Wikidata:SPARQL_tutorial): `VALUES`, `GROUP BY`, `SAMPLE`, `LIMIT` / `OFFSET`
- [Wikidata Query Service (try queries here)](https://query.wikidata.org/): test the query before putting it in code
- [Wikidata Query Service: User Manual (limits, timeouts, etiquette)](https://www.mediawiki.org/wiki/Wikidata_Query_Service/User_Manual): query limits and optimization tips
- [TanStack Query: Infinite queries](https://tanstack.com/query/v5/docs/framework/react/guides/infinite-queries): `getNextPageParam` and `hasNextPage`
- [TanStack Query: `useInfiniteQuery` reference](https://tanstack.com/query/v5/docs/framework/react/reference/useInfiniteQuery): options of `useInfiniteQuery`

---

## Acceptance Criteria

- [ ] With `live`, the Home feed shows real works for today's Artist of the Day, matching the layout in #12 (natural aspect ratios, titles, "Artist · Year")
- [ ] Picking each of the movements in the sheet loads real works or shows the "Nothing here yet" state
- [ ] Scrolling loads at least 3 pages without duplicates or gaps; the feed ends only when Wikidata returns fewer than 20 rows
- [ ] A page with dropped malformed rows still reports `hasMore` correctly
- [ ] A timeout or network failure shows the existing error states (first page, and "Couldn't load more.")
- [ ] The query builders are pure functions and use `qidValues`
- [ ] Both `// TODO: wire to Wikidata (B7-02)` comments are gone
- [ ] Renders without errors on Android; `pnpm check` passes

---

## B7-03: Artwork Detail Query

`batch:B7` `type:be` `size:M`

## Description

Replace the mock `getArtwork` with the real detail query, so Art View shows real movement, genre, material and "held at" values. When an artwork has no curated movement of its own, fall back to its creator's. After this issue, saving from Art View stores a correct curated `movementId` for real works.

**Reference:** Doc §6.5 (artwork detail, multi-row behavior), §6.9, §7.5, §8.4.4. Spike results for real multi-row examples. Replaces the `// TODO: wire to Wikidata (B7-03)` and `// TODO: replace with the creator-movement query (B7-03)` comments from #20.

---

## Implementation Notes

- **Query builder** `buildArtworkDetailQuery(id)` in `src/features/artworks/queries.ts`, from Doc §6.5, with the id through `qidValues`. It returns `?movementIds` (all movement QIDs, comma-separated) as patched in the doc.
- **Rows → one detail:** run the rows through `mergeDetailRows` (#2), which merges rows with the same artwork QID (several creators or collections can produce more than one row). Use the spike's examples as test data and put a few in `src/shared/mocks/samples/` if #5 did not.
- **Curated movement ids:** keep only the ids present in `CURATED_MOVEMENT_IDS` (#3) in `movementIds`, exactly as the mock `getArtwork` does.
- **Creator-movement fallback** (Doc §6.5, §6.9), in this order, only when the artwork has no curated movement:
  1. If the creator is a curated artist (`getArtistById`), use that artist's `movementId` and `movementName`. No request.
  2. Otherwise run one small second query for the creator's `P135` movements, keep the first curated one, and set it as `movementIds` and `movements` (display name from `movements.ts`).
  3. Otherwise leave both empty. The Movement row is then hidden (Doc §7.5).
- **Not found:** an id with no rows throws a typed `ArtworkNotFoundError`. Art View already has the "Artwork not found" state (#19); route this error to it instead of the "Couldn't load details." state.
- **Missing fields:** empty `GROUP_CONCAT` values become `null` (`emptyToNull`, #2), so `DetailRow` hides them.
- Test on 10 real artworks: one with several creators, one with no movement, one with no collection, one by a non-curated artist (fallback step 2), and a bad id.

## Links & Research

**Built on (earlier issues):**
- #2: `mergeDetailRows`
- #3: `getArtistById`, `CURATED_MOVEMENT_IDS`
- #14: `resolveMovementId`
- #19, #20: Art View, seeding and its error states
- #28: client

**Project docs:**
- Documentation §6.5 (detail query), §6.9, §7.5, §9.1
- `docs/wikidata-spike.md` (multi-row examples)

**External docs:**
- [Wikidata: SPARQL tutorial (`VALUES`, `OPTIONAL`, `GROUP_CONCAT`, `SAMPLE`)](https://www.wikidata.org/wiki/Wikidata:SPARQL_tutorial): `OPTIONAL`, `GROUP_CONCAT`
- [Wikidata Query Service (try queries here)](https://query.wikidata.org/): test the detail and creator-movement queries
- [TanStack Query: Placeholder query data](https://tanstack.com/query/v5/docs/framework/react/guides/placeholder-query-data): how the seed from #20 becomes `placeholderData`

---

## Acceptance Criteria

- [ ] Art View shows real movement, genre, material and "held at" for a famous artwork, with the layout from #20
- [ ] An artwork with several creators or collections returns one merged `ArtworkDetail`
- [ ] An artwork with no movement of its own shows its creator's curated movement (curated artist: no extra request; other artist: one extra request)
- [ ] An artwork whose creator has no curated movement hides the Movement row
- [ ] Saving from Art View with real details stores a curated `movementId`, or `null` when none exists
- [ ] A bad or unknown id shows "Artwork not found"; a network failure shows "Couldn't load details." with "Try again"
- [ ] Both `// TODO` comments for #30 are gone
- [ ] Renders without errors on Android; `pnpm check` passes

---

## B7-04: Search Flow

`batch:B7` `type:be` `size:L`

## Description

Replace the mock `searchAll` with the real two-step search: a fast name lookup, then one SPARQL query that sorts the candidates into artists and artworks. After this issue, typing in the Home search bar finds real artists and artworks, and a stale request never overwrites a newer one.

**Reference:** Doc §6.2 (properties), §6.6 (search flow), §6.7, §8.4.4, §9.3. Spike results (search sketch and timings). Replaces the `// TODO: wire to Wikidata (B7-04)` and `// TODO: honor the signal in the real search (B7-04)` comments.

---

## Implementation Notes

- **Step 1: name lookup.** `searchEntities(query, { signal })` (#28): up to 20 QIDs, in the order Wikidata ranked them. No candidates means no second request: return `{ artists: [], artworks: [] }` at once.
- **Step 2: classification.** One SPARQL query with `VALUES ?item { ... }` (through `qidValues`), finalized from the spike's sketch, that splits the candidates:
  - **Artists:** items with `P106` painter (`Q1028181`) or sculptor (`Q1281618`). Returns name, birth and death year (`P569` / `P570`) and an optional portrait (`P18`), plus the occupations, so a person who is both comes back with both. Row schema → `ArtistResult` (#2), `occupations` as an array.
  - **Artworks:** items with `P170` (creator) and `P18` (image). Returns the same fields as a feed item (`ArtworkListItem`, with `artistId`).
  - Anything else is discarded. If an item matches both, treat it as an artist.
- Finalize the classification row schema from #2 (it was left small on purpose) and remove its `// TODO: finalize ... (B7-04)`.
- **Order:** keep Wikidata's ranking within each group. The UI shows up to 5 artists (#17); return up to 20 candidates' worth and let the screen cut.
- **Portrait URLs** use `imageUrl(raw, 120)`; artworks use the feed size (800), as the feed cards do.
- **Cancellation:** both steps take the `AbortSignal`. An aborted search must neither throw to the UI nor leave a half-finished result in the cache. If the signal fires between step 1 and step 2, skip step 2.
- **Cache:** key `["search", query]`, `staleTime` 1 h, not persisted (#33 sets the options).
- Test: "monet", "van" (several artists), "water lilies" (artworks only), "blue horses" (nothing), a name with accents ("velázquez"), a name that returns only non-art items, and typing fast so several requests overlap.

## Links & Research

**Built on (earlier issues):**
- #4: `searchAll` signature
- #2: classification row schema (finalized here)
- #17: Search mode UI, debounce and cancellation
- #28: client

**Project docs:**
- Documentation §6.2, §6.6, §8.4.4
- `docs/wikidata-spike.md` (search sketch)

**External docs:**
- [Wikidata API: `wbsearchentities`](https://www.wikidata.org/w/api.php?action=help&modules=wbsearchentities): parameters and response of the name lookup
- [Wikidata: SPARQL tutorial (`VALUES`, `OPTIONAL`, `GROUP_CONCAT`, `SAMPLE`)](https://www.wikidata.org/wiki/Wikidata:SPARQL_tutorial): `VALUES ?item { ... }` for the classification
- [Wikidata Query Service (try queries here)](https://query.wikidata.org/): test the classification query
- [TanStack Query: Query cancellation](https://tanstack.com/query/v5/docs/framework/react/guides/query-cancellation): cancelling the older request when the input changes

---

## Acceptance Criteria

- [ ] Searching "van" on Home shows real artists (with lifespan and occupations) and real artworks, in the layout from #17
- [ ] An artist who is both painter and sculptor shows "Painter · Sculptor"
- [ ] "blue horses" (or any query with no art matches) shows the "No artworks found" state, and a query with no name matches makes only one request
- [ ] Typing quickly cancels the older requests; the screen only ever shows the result of the latest query
- [ ] A failed request shows "Search isn't available right now" with a working "Try again"
- [ ] Both `// TODO` comments for #31 are gone
- [ ] Renders without errors on Android; `pnpm check` passes

---

## B7-05: Verified Curated Data

`batch:B7` `type:be` `size:M`

## Description

Turn the draft `movements.ts` and `artists.ts` from #3 into verified data, using the spike's findings. Every QID is checked against Wikidata, weak entries are replaced or dropped, and a small script makes the check repeatable. After this issue, nothing in the curated lists is a guess.

**Reference:** Doc §6.3, §12 (decisions 1 to 3), `docs/wikidata-spike.md`. Removes every `// TODO(B7-05)`.

---

## Implementation Notes

- **Apply the spike's table** to both files: correct QIDs, names, birth and death years, occupations and `movementId`s. Search the repo for `TODO(B7-05)`; none may remain.
- **Movements:** drop any movement the spike flagged (too few works with images, or the query times out). If one is dropped, give its artists a nearby movement, and update the movement list in `docs/ui-spec.md` §6.7 and the table in Doc §6.3 so they match the app. Fewer than 12 movements is fine, but the picker must have at least 8.
- **Artists:** replace any artist with fewer than 20 works (the feed would end after one page) using the spike's suggestions. Keep a mix of painters and sculptors, and keep every movement used by at least one artist. Check that **every** artist loads a first page with real works through #29 on a real device.
- **Artist of the Day:** the order of `ARTISTS` decides which artist shows on which day (`artistOfTheDay`, Doc §6.4). Put the artists with the most works and the best images first, so the first week looks good.
- **Verify script:** add `scripts/verify-curated-data.js` (Node, plain `fetch`, no dependencies) and a `pnpm verify:data` script. For every curated QID it checks that the label matches, and for every artist that the work count is at least 20; for every movement that works exist. It prints a table and exits non-zero on a failure. It is a developer tool, not part of `pnpm check` and not run in git hooks. Add it to `docs/guides/scripts.md`.
- Update the data validation from #3 so a bad entry still throws in `__DEV__`.
- Close Doc §12 decisions 1 to 3 (list the final result there).

## Links & Research

**Built on (earlier issues):**
- #3: the draft lists being finalized
- #5: the spike's findings
- #29: used to check that each first page loads

**Project docs:**
- Documentation §6.3, §6.4, §12 (decisions 1 to 3)
- UI spec §6.7 (movement list), Scripts guide

**External docs:**
- [Wikidata Query Service (try queries here)](https://query.wikidata.org/): look up QIDs and count works
- [Wikidata: SPARQL tutorial (`VALUES`, `OPTIONAL`, `GROUP_CONCAT`, `SAMPLE`)](https://www.wikidata.org/wiki/Wikidata:SPARQL_tutorial): counting with `COUNT` and `GROUP BY`
- [Node.js: global `fetch`](https://nodejs.org/api/globals.html#fetch): the verify script uses plain `fetch`

---

## Acceptance Criteria

- [ ] No `// TODO(B7-05)` comments remain in the repo
- [ ] `pnpm verify:data` passes: every label matches, every artist has at least 20 works, every kept movement has works
- [ ] Every curated artist's first Home page loads real works on a device
- [ ] The picker has the verified movements; if any was dropped, Doc §6.3 and `docs/ui-spec.md` §6.7 list the same ones
- [ ] Every movement is used by at least one artist, and every artist's `movementId` exists
- [ ] The first seven artists in `ARTISTS` are the strongest ones
- [ ] Doc §12 decisions 1 to 3 are closed
- [ ] `scripts-guide.md` lists `pnpm verify:data`; `pnpm check` passes

---

## B7-06: Cache Rules & Commons Images

`batch:B7` `type:be` `size:M`

## Description

Apply the caching rules from the documentation to the real queries, keep the persisted cache from growing too large, send the required header with every Commons image request, and make real data the default. After this issue, previously viewed artworks survive an app restart and open instantly, and the app talks to Wikimedia the way Wikimedia asks.

**Reference:** Doc §6.1 (image header), §6.7, §6.8 (cache table). Replaces the `// TODO: add Api-User-Agent header (B7-06)` comments from #12 and the persister setup from #6.

---

## Implementation Notes

- **Per-query options** (Doc §6.8), set in the hooks so each rule lives next to its query:

  | Query key                            | `staleTime` | Persisted | Retries |
  | ------------------------------------ | ----------- | --------- | ------- |
  | `["artistWorks", artistId]`          | 24 h        | Yes       | 2       |
  | `["movementWorks", movementId]`      | 24 h        | Yes       | 2       |
  | `["artwork", artworkId]`             | 7 days      | Yes       | 2       |
  | `["search", query]`                  | 1 h         | No        | 2       |

  Persisted queries need `gcTime` of 7 days (it must be at least the persister's `maxAge`). Use the same retry rules as the client in #28 and make sure TanStack Query's retries and the client's retries do not multiply (decide which layer retries and write it in a comment).
- **Persisted size.** AsyncStorage on Android has a total quota of about 6 MB by default, and infinite queries with many pages can fill it. Throttle the persister writes (`throttleTime` around 1 s), measure the stored size after browsing about 10 artists, 5 movements and 20 artworks, and add a guard: if the serialized cache goes over about 4 MB, drop the oldest persisted queries. Describe the numbers in the PR.
- **Cache version.** Pass a `buster` (the app version or a schema version constant) to the persister, so a changed schema never loads old data.
- **Commons images** (Doc §6.1): add `commonsImageSource(raw, width)` in `src/shared/utils/` that returns `{ uri: imageUrl(raw, width), headers: { "Api-User-Agent": ... } }` using the constant from #28. Use it in every `expo-image` that loads artwork or portrait images: `ArtworkImage`, `ArtworkFeedCard`, `MasonryPin`, `ArtistResultRow`. Remove every `// TODO: add Api-User-Agent header ... (B7-06)`. DiceBear avatars do not need it.
- **Check the redirect:** `Special:FilePath` redirects to the real file. Confirm on a real device that the header survives it and that images load at 120, 400, 800 and 1200px (the spike did one).
- **Default source:** change the default of `EXPO_PUBLIC_WIKIDATA_SOURCE` to `live` in the config and `.env.example`. Keep `mock` available for offline work until #41.
- Test the persisted cache: view an artist's feed and an artwork, kill the app, turn on airplane mode, reopen, and check that both still show.

## Links & Research

**Built on (earlier issues):**
- #6: the persister and client setup
- #12: the feed card image `// TODO`
- #19: `ArtworkImage`
- #21: `MasonryPin`
- #17: `ArtistResultRow` portraits
- #29, #30, #31: the queries that get their rules

**Project docs:**
- Documentation §6.1, §6.7, §6.8

**External docs:**
- [TanStack Query: Caching](https://tanstack.com/query/v5/docs/framework/react/guides/caching): `staleTime` vs `gcTime`
- [TanStack Query: Important defaults](https://tanstack.com/query/v5/docs/framework/react/guides/important-defaults): default retry and refetch behavior to override
- [TanStack Query: `persistQueryClient`](https://tanstack.com/query/v5/docs/framework/react/plugins/persistQueryClient): `maxAge`, `buster`, `dehydrateOptions`
- [TanStack Query: `createAsyncStoragePersister`](https://tanstack.com/query/v5/docs/framework/react/plugins/createAsyncStoragePersister): `throttleTime` and the storage key
- [AsyncStorage docs](https://react-native-async-storage.github.io/async-storage/): storage limits on Android
- [Expo: expo-image](https://docs.expo.dev/versions/latest/sdk/image/): `source.headers` and cache policy
- [Wikimedia: User-Agent policy](https://foundation.wikimedia.org/wiki/Policy:Wikimedia_Foundation_User-Agent_Policy): why Commons image requests need the header
- [Commons: `Special:FilePath`](https://commons.wikimedia.org/wiki/Special:FilePath): redirect behavior

---

## Acceptance Criteria

- [ ] Every Wikidata query uses the `staleTime`, retry and persistence rules in the table; `search` is never persisted
- [ ] After a restart in airplane mode, a previously viewed artist feed and artwork still open from the cache
- [ ] The persisted cache stays under about 4 MB after the browsing test; the numbers are in the PR
- [ ] Changing the cache version discards the old persisted data
- [ ] Every artwork and portrait image request carries the `Api-User-Agent` header, at 120, 400, 800 and 1200px
- [ ] No `// TODO ... (B7-06)` comments remain
- [ ] `live` is the default source; `mock` still works when set
- [ ] Renders without errors on Android; `pnpm check` passes


---

# B8 · Backend: Firebase: issues

Milestone: **B8 · Backend: Firebase**. Labels: `batch:B8`, `type:be`, plus `size:*` as listed per issue.

These issues replace the mock auth and the mock saved store with real Firebase Authentication and Cloud Firestore, behind the seams built in #6, #14 and B5. **No screens change.** Hooks, schemas, query keys and copy stay as they are; only function bodies and providers are swapped. No screenshots are needed.

The Firebase project, Firestore rules and the three composite indexes already exist (setup history §12, Firebase guide §2 to §7). These issues use them and check that they work.

**Source switch.** #34 adds `EXPO_PUBLIC_FIREBASE_SOURCE` (`mock` or `live`). It defaults to `mock` while B8 is in progress, so the app keeps working between issues, and #40 flips the default to `live`. It is independent of `EXPO_PUBLIC_WIKIDATA_SOURCE` (B7) and `EXPO_PUBLIC_MOCK_MODE` (#4). #41 removes the mock branches.

**Suggested order:** #34, #35, #36, #37, #39, #38, #40.

**One shared listener.** Profile data and the saved ids both live on `users/{uid}`, so the app opens **one** `onSnapshot` listener on that document (built in #34) and everything reads from it. This keeps Firestore reads low (Doc §5.2) and gives one place to detach before sign-out and account deletion.

| ID    | Title                                   | Type | Size | Depends on                  |
| ----- | --------------------------------------- | ---- | ---- | --------------------------- |
| B8-01 · #34 | Firebase Auth & User Document           | be   | M    | #6, #10, #24         |
| B8-02 · #35 | Saving Artworks (Firestore)             | be   | M    | #14, #34                |
| B8-03 · #36 | Saved Queries & Pagination              | be   | L    | #21, #22, #23, #35  |
| B8-04 · #37 | Change Password (Firebase)              | be   | S    | #25, #34                |
| B8-05 · #38 | Hard Delete Account                     | be   | M    | #26, #34, #36         |
| B8-06 · #39 | Log Out & Session Persistence           | be   | S    | #24, #35                |
| B8-07 · #40 | Rules, Indexes & Go Live                | be   | S    | #34 to #39              |

---

## B8-01: Firebase Auth & User Document

`batch:B8` `type:be` `size:M`

## Description

Replace the mock `AuthProvider` with the real one: Login and Register go through Firebase Authentication, a `users/{uid}` document is created at registration, and a missing user document is recreated at sign-in. This issue also builds the shared `users/{uid}` listener that Profile (now) and the saved ids (#35) read from. After this issue, a real person can create an account, close the app, reopen it, and still be signed in.

**Reference:** Doc §3.1, §5.1, §5.2, §5.4 (register), §5.8 (last paragraph), §9.3. Firebase guide §2, §3, §8, §9.

---

## Implementation Notes

- **Switch.** Add `EXPO_PUBLIC_FIREBASE_SOURCE` (`mock` | `live`, default `mock`) next to the other switches (#4, #28), in `.env.example` and in the "Mocks" section of `docs/guides/scripts.md`. `AuthProvider` picks the real or mock implementation from it.
- **Real provider** (`src/features/auth/`, replaces the `// TODO: wire to Firebase (B8-01)` comments from #6). Same context value as the mock: `{ status: "loading" | "signedIn" | "signedOut", user, signIn, signUp, signOut }`, so nothing else changes. Subscribe with `onAuthStateChanged(auth, ...)`; `status` stays `"loading"` until the first callback (the splash is held until then, #6). The `auth` instance already has AsyncStorage persistence (`src/shared/services/firebase.ts`).
- **`signIn`** → `signInWithEmailAndPassword`. **`signUp({ username, email, password })`** → `createUserWithEmailAndPassword`, then `setDoc(users/{uid}, { username, email, avatarStyle: "lorelei", avatarSeed: generateAvatarSeed(), savedIds: [], createdAt: serverTimestamp() })` (Doc §5.2; `generateAvatarSeed` is from #24). The username is not unique in v1.
- **Errors.** Firebase throws errors with a `code`, the same shape the mock uses, so `mapAuthError` (#10) works unchanged. A wrong email or password arrives as `auth/invalid-credential` (Firebase guide §8). Keep the app's own rule of 8 characters (Firebase's minimum is 6).
- **Missing user document** (Doc §5.8). Add `ensureUserDoc(user)`: if `users/{uid}` does not exist, create it with `username` = the email's local part cleaned to the username rules (letters, numbers, `_` and `.`, 3 to 20 characters; pad short ones, for example with `user`), a new random avatar seed and `savedIds: []`.
  - Call it after `signIn` and once at app start when a stored session resolves.
  - **Do not call it from `onAuthStateChanged` during `signUp`.** The auth state fires as soon as the account is created, before the `setDoc` with the chosen username has finished, and the helper would race it. Keep an in-progress flag in the provider.
  - If the `setDoc` in `signUp` fails after the account was created, retry it once; if it still fails, the user stays signed in and `ensureUserDoc` recreates the document at the next start. Mention this in a comment.
- **Shared user-document listener.** `useUserDoc()` in `src/shared/hooks/`: one `onSnapshot(users/{uid})` started when the user is signed in, detached on sign-out. It parses the document with the `UserProfile` schema (#2) and exposes `{ profile, savedIds, isReady }`, where `isReady` becomes true after the first snapshot. `useProfile()` (#24) now reads from it. Expose a `detach()` that #38 and #39 call before signing out or deleting the account, so no listener is left running against a document the user can no longer read.
- **Clean up the test data** left by the Firebase guide's test (`docs/guides/firebase.md` §8): delete `test@test.com` in Authentication and its `users/{uid}` document (which only contains `{ test: true }`) in the console. Remove that test snippet from the guide.
- Check on a real device that registering shows the document in the Firestore console with every field of Doc §5.2.

## Links & Research

**Built on (earlier issues):**
- #6: the auth context shape and the mock `signIn` / `signUp` / `signOut` this replaces
- #10: `mapAuthError`, the error copy and where each message shows
- #24: `generateAvatarSeed()`, `useProfile()`, the `UserProfile` shape on screen
- #2: `UserProfile` schema

**Project docs:**
- Documentation §3.1, §5.1, §5.2, §5.4, §5.8, §9.3
- Firebase guide §2 (console setup), §3 (`firebase.ts`), §8 (error codes and the old test), §9
- Setup history §12 (what already exists in the project)

**External docs:**
- [Firebase: Get started with Auth (web)](https://firebase.google.com/docs/auth/web/start): initializing and the auth instance
- [Firebase: Password-based auth](https://firebase.google.com/docs/auth/web/password-auth): `createUserWithEmailAndPassword`, `signInWithEmailAndPassword`
- [Firebase: Manage users](https://firebase.google.com/docs/auth/web/manage-users): `onAuthStateChanged` and the current user
- [Firebase: Auth state persistence](https://firebase.google.com/docs/auth/web/auth-state-persistence): why the session survives a restart
- [Firebase: Auth error codes](https://firebase.google.com/docs/reference/js/auth#autherrorcodes): the codes `mapAuthError` handles
- [Firebase: Add data to Firestore](https://firebase.google.com/docs/firestore/manage-data/add-data): `setDoc`, `serverTimestamp()`
- [Firebase: Get realtime updates](https://firebase.google.com/docs/firestore/query-data/listen): `onSnapshot` and its error callback
- [Expo: Using Firebase](https://docs.expo.dev/guides/using-firebase/): the JS SDK in Expo Go

---

## Acceptance Criteria

- [ ] With `live`, registering a new account creates the auth user and a `users/{uid}` document with every field of Doc §5.2, and lands on Home
- [ ] Logging in with the new account works; a wrong password shows "Email or password is incorrect." under the password field; an existing email on Register shows "An account with this email already exists."
- [ ] Closing and reopening the app keeps the session and opens Home with no flash of Login
- [ ] Deleting the user document in the console and logging in again recreates it with a valid username and a new avatar seed
- [ ] `ensureUserDoc` does not run during `signUp` (checked by registering with a username that differs from the email prefix; the document keeps the chosen username)
- [ ] `useUserDoc` opens one listener per signed-in session and `detach()` stops it; Profile shows the real username, email and avatar
- [ ] The test account `test@test.com` and its document are deleted and the test snippet is gone from the Firebase guide
- [ ] `EXPO_PUBLIC_FIREBASE_SOURCE` exists, defaults to `mock`, and is documented
- [ ] No `// TODO: wire to Firebase (B8-01)` comments remain; `pnpm check` passes

---

## B8-02: Saving Artworks (Firestore)

`batch:B8` `type:be` `size:M`

## Description

Replace the mock saved store with Firestore. Saving writes a snapshot of the artwork and adds its id to the user's `savedIds` in one atomic batch, and the heart reads the ids from the shared user-document listener. After this issue, a heart tapped on one screen is correct everywhere, instantly, and survives a restart and a second device.

**Reference:** Doc §5.1 to §5.4, §6.9, §8.3, §9.3. Firebase guide §4, §5, §9.

---

## Implementation Notes

- **`useSavedIds()`** (#14, interface unchanged): `savedIds` is the `Set` built from `users/{uid}.savedIds` through `useUserDoc` (#34); `isReady` comes from the first snapshot (#23). Replaces `// TODO: wire to Firestore onSnapshot + writeBatch (B8-02)`.
- **`save(artwork, dimensions, movementContext)`** (Doc §5.4): one `writeBatch` with `set(users/{uid}/savedArtworks/{id}, snapshot)` and `update(users/{uid}, { savedIds: arrayUnion(id) })`. **`unsave(id)`**: `delete(savedArtworks/{id})` and `update(users/{uid}, { savedIds: arrayRemove(id) })`. Both writes are in one batch, so the array and the subcollection cannot drift apart.
- **Snapshot.** Use the same pure builder as the mock: extract `buildSavedSnapshot(artwork, dimensions, movementId)` from the mock `save()` (#14) into `src/shared/utils/` if it is still inline, so both versions produce the same fields (Doc §5.3) with `searchTokens(title, artistName)` and `resolveMovementId` (Doc §6.9). `savedAt` is `serverTimestamp()`.
- **Optimistic update.** The snapshot listener sees the local write at once (Firestore's latency compensation), so the heart changes immediately. If the server rejects the write, the listener reverts it; also show the toast "Couldn't update. Try again." from the batch's rejection (#14 copy).
- **Offline.** With the default memory cache, a write made offline stays queued and its promise stays pending until the connection returns. The heart stays correct through the local snapshot. Do not add a spinner or timeout here; #42 decides the offline wording. Note this in a comment.
- **Fresh Saved list.** After every save or unsave settles, invalidate the `["saved", uid]` queries. Replaces `// TODO: invalidate after writeBatch (B8-02)` from #21.
- Guard: if no user is signed in, `save` and `unsave` throw before touching Firestore.
- Test: save the same artwork twice quickly (double-tap), save then unsave quickly, save from Home, Art View and a search result, and watch the document in the console.

## Links & Research

**Built on (earlier issues):**
- #14: `useSavedIds` interface, the optimistic heart, `resolveMovementId`, the toast and the mock store being replaced
- #34: `useUserDoc` (the shared listener) and the signed-in user
- #21, #23: the saved list invalidation and `isReady`
- #4: `searchTokens`

**Project docs:**
- Documentation §5.1 to §5.4, §6.9, §8.3, §9.3
- Firebase guide §4 (data layout), §5 (rules), §9 ("Keep in mind")

**External docs:**
- [Firebase: Transactions and batched writes](https://firebase.google.com/docs/firestore/manage-data/transactions): `writeBatch` and its atomicity
- [Firebase: Add data to Firestore](https://firebase.google.com/docs/firestore/manage-data/add-data): `setDoc`, `serverTimestamp()`
- [Firebase: Update fields (`arrayUnion` / `arrayRemove`)](https://firebase.google.com/docs/firestore/manage-data/add-data#update_elements_in_an_array): the `savedIds` array updates
- [Firebase: Get realtime updates](https://firebase.google.com/docs/firestore/query-data/listen): local writes and latency compensation
- [TanStack Query: Query invalidation](https://tanstack.com/query/v5/docs/framework/react/guides/query-invalidation): invalidating `["saved", uid]`

---

## Acceptance Criteria

- [ ] With `live`, tapping a heart saves the artwork: the document appears in `savedArtworks/{id}` with every field of Doc §5.3 and the id appears in `users/{uid}.savedIds`
- [ ] Unsaving removes both; the document and the array never disagree (checked after quick save/unsave sequences)
- [ ] The heart changes instantly everywhere for the same artwork and is the same after an app restart
- [ ] A write rejected by Firestore (test by temporarily breaking the rules in the console, then restoring them) reverts the heart and shows "Couldn't update. Try again."
- [ ] The Saved list and count update after saving or unsaving on another screen
- [ ] Double-tapping the same image twice writes once and does not create a duplicate id
- [ ] `isReady` is false until the first snapshot and true after it
- [ ] `buildSavedSnapshot` is shared by the mock and the real version
- [ ] No `// TODO ... (B8-02)` comments remain; `pnpm check` passes

---

## B8-03: Saved Queries & Pagination

`batch:B8` `type:be` `size:L`

## Description

Replace the mock `getSavedArtworks` with the real Firestore queries for the Saved tab: default, by movement, by search, and movement with search, all newest first and paged 20 at a time. After this issue, Saved works against real data, and the three composite indexes are used by real queries.

**Reference:** Doc §5.3, §5.5, §5.6, §6.8, §8.4.4. Firebase guide §6 (indexes).

---

## Implementation Notes

- **Where:** the body of `getSavedArtworks({ movementId, token, cursor })` in `src/features/saved/api.ts` (B5 seam). Keep the signature, the hook, the key `["saved", uid, movementId, token]` and `staleTime: 0`. Replaces `// TODO: wire to Firestore queries (B8-03)` in #21 and #22.
- **Queries** on `users/{uid}/savedArtworks` (Doc §5.5), always `orderBy("savedAt", "desc")`, `limit(20)` and `startAfter(cursor)` for later pages:

  | State             | `where` clauses                                                              | Index used                                  |
  | ----------------- | ---------------------------------------------------------------------------- | ------------------------------------------- |
  | Default           | none                                                                         | automatic single-field                      |
  | Movement          | `movementId == m`                                                            | `movementId` ASC, `savedAt` DESC            |
  | Search            | `searchTokens array-contains t`                                              | `searchTokens` CONTAINS, `savedAt` DESC     |
  | Movement + search | both                                                                         | `movementId`, `searchTokens`, `savedAt`     |

- **Token:** the first word of the input through `searchToken` (#4), at least 2 characters. Extra words are filtered **client-side** on the page: every extra word must be a prefix of one of the item's tokens (same rule as the mock, #22).
- **Cursor:** the last `DocumentSnapshot` of the page is the next page's cursor (`pageParam`). Snapshots are not serializable, which is fine because Saved queries are never persisted (Doc §6.8).
- **`hasMore` comes from the raw document count** (`docs.length === 20`), not from the filtered count. Because extra-word filtering can empty a page while more exist, the function keeps reading raw pages (up to 5) until it has at least 10 matching items or runs out, and returns `{ items, nextCursor, hasMore }`. Describe the loop in a comment.
- **Parse and drop:** read each document with `data({ serverTimestamps: "estimate" })` so an item saved a moment ago (whose server time is still pending) has a usable `savedAt`, then validate with `SavedArtworkSchema` (#2). Invalid documents are dropped, with a `__DEV__` warning.
- **Errors:** retries 1 (Doc §6.8). A missing index returns `failed-precondition` with a link that creates it; in `__DEV__` log that link, and if you create an index in the console, copy it into `firestore.indexes.json` and deploy (Firebase guide §6).
- Items with `movementId: null` never match a movement filter (the `==` query excludes them), as designed (#22).
- Test with a few hundred saved items (a throwaway helper that saves fake artworks to your test account, `// TODO: remove (B9-01)`): all four query states, three pages in a row, a multi-word search, search and movement together, no results.

## Links & Research

**Built on (earlier issues):**
- #21, #22, #23: the Saved screen, hook, filters, states and the mock query this replaces
- #4: `searchToken` and `searchTokens`
- #2: `SavedArtworkSchema`
- #35: how saved documents are written (what the queries read)

**Project docs:**
- Documentation §5.3, §5.5, §5.6, §6.8, §8.4.4
- Firebase guide §6 (indexes, what `CONTAINS` means, the "forgot one" link) and §7 (deploying)

**External docs:**
- [Firebase: Queries](https://firebase.google.com/docs/firestore/query-data/queries): `where` and `array-contains`
- [Firebase: Order and limit data](https://firebase.google.com/docs/firestore/query-data/order-limit-data): `orderBy` and `limit`
- [Firebase: Paginate data with query cursors](https://firebase.google.com/docs/firestore/query-data/query-cursors): `startAfter(snapshot)`
- [Firebase: Index types and management](https://firebase.google.com/docs/firestore/query-data/indexing): composite indexes and the missing-index error
- [Firebase: Index definitions reference (`firestore.indexes.json`)](https://firebase.google.com/docs/reference/firestore/indexes): the `arrayConfig` field
- [Firebase: `DocumentSnapshot.data` options](https://firebase.google.com/docs/reference/js/firestore_.documentsnapshot#documentsnapshotdata): `serverTimestamps: "estimate"`
- [TanStack Query: Infinite queries](https://tanstack.com/query/v5/docs/framework/react/guides/infinite-queries): passing the cursor as `pageParam`

---

## Acceptance Criteria

- [ ] With `live`, Saved shows the user's real saved artworks, newest first, 20 per page, with working infinite scroll over a few hundred items
- [ ] Movement, search, and movement with search each return the correct items, and none of them shows an index error
- [ ] A multi-word search returns only items matching every word, and does not end early when a page filters down to nothing
- [ ] Items without a curated movement appear unfiltered and in search, never under a movement filter
- [ ] An artwork saved a second ago appears at the top with a usable date, even before the server confirms the write
- [ ] A malformed document in the console is dropped without breaking the list
- [ ] A forced failure (airplane mode on first load) shows the existing error state with "Try again"
- [ ] No `// TODO: wire to Firestore queries (B8-03)` comments remain; `pnpm check` passes

---

## B8-04: Change Password (Firebase)

`batch:B8` `type:be` `size:S`

## Description

Make the Change password sheet really change the password: reauthenticate with the current password, then update it. After this issue, the new password works for the next login and the old one does not.

**Reference:** Doc §5.4 (change password), §9.3. Firebase guide §8.

---

## Implementation Notes

- **Where:** the body of `changePassword(currentPassword, newPassword)` in `src/features/auth/api.ts` (#25). Replaces `// TODO: wire to reauthenticateWithCredential + updatePassword (B8-04)`.
- **Flow:** `reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, currentPassword))`, then `updatePassword(user, newPassword)`. Guard against a missing current user or email. The user stays signed in on this device.
- **Errors** through `mapAuthError(error, "changePassword")` (#10): a wrong current password (`auth/invalid-credential`) shows "Current password is incorrect." under the current-password field; a network failure shows "Couldn't update your password. Try again.". Extend the mapping so `auth/too-many-requests` in the `changePassword` context shows "Too many attempts. Try again later." as a form message (#10 only covered login and register). Unknown codes keep the generic fallback.
- Test: wrong current password, correct change, then log out and log in with the new password (works) and the old one (fails), and a network error.

## Links & Research

**Built on (earlier issues):**
- #25: the sheet, the form and the mock `changePassword` this replaces
- #10: `mapAuthError` and its contexts
- #34: the real auth provider and current user

**Project docs:**
- Documentation §5.4, §9.3
- Firebase guide §8 (error table)

**External docs:**
- [Firebase: Manage users (re-authenticate, update password)](https://firebase.google.com/docs/auth/web/manage-users): `reauthenticateWithCredential`, `updatePassword`, and why a recent login is needed
- [Firebase: Auth error codes](https://firebase.google.com/docs/reference/js/auth#autherrorcodes): `invalid-credential`, `too-many-requests`, `requires-recent-login`

---

## Acceptance Criteria

- [ ] With `live`, a correct current password and a valid new one closes the sheet with "Password updated"; logging in with the new password works and the old one fails
- [ ] A wrong current password shows "Current password is incorrect." under that field and changes nothing
- [ ] Repeated wrong attempts show "Too many attempts. Try again later." above the button
- [ ] A network failure shows "Couldn't update your password. Try again."
- [ ] The `// TODO` for #37 is gone; `pnpm check` passes

---

## B8-05: Hard Delete Account

`batch:B8` `type:be` `size:M`

## Description

Make "Delete account" permanent: reauthenticate, delete every saved artwork, delete the user document, delete the auth user, clear the local caches and land on Login with the toast. The order matters, because once the auth account is gone the rules block access to the data. After this issue, no data of a deleted user remains, and a failure in the middle never leaves the user stuck.

**Reference:** Doc §5.8, §7.9, §9.3. Firebase guide §9 ("Delete account: no cascade delete").

---

## Implementation Notes

- **Where:** the body of `deleteAccount(password)` in `src/features/auth/api.ts` (#26). Replaces `// TODO: wire to reauthenticateWithCredential, batched deletes and deleteUser (B8-05)`. The steps are the same as the mock's:
  1. **Reauthenticate** with the password from the sheet.
  2. **Delete all `savedArtworks`** in batches of up to 450: read up to 450 documents, delete them in one `writeBatch`, commit, repeat until a read comes back empty. The loop is safe to run again after a failure.
  3. **Delete `users/{uid}`.**
  4. **`deleteUser(auth.currentUser)`.**
  5. `queryClient.clear()` and remove the persisted query cache from AsyncStorage (the storage key from the #6 persister).
  6. The auth state flips, the protected routes send the user to Login, and the toast "Your account was deleted." shows (root toast provider, #14).
- **Detach listeners first.** Before step 3, call `detach()` from `useUserDoc` (#34) and stop any other Firestore listener. Otherwise, once the document and the auth user are gone, the listeners fire permission errors or "document missing" updates into screens that are about to unmount.
- **Partial failure** (Doc §5.8). If step 2 or 3 fails, nothing is lost and the user can retry (the loop resumes). If step 4 fails after the data was deleted, the user stays signed in with an empty collection and can retry; at the next start `ensureUserDoc` (#34) recreates a fresh user document. The error shows as "Couldn't delete your account. Try again." above the button, and a wrong password (step 1) as "Password is incorrect." under the field, both from `mapAuthError(error, "deleteAccount")` (#10; extend it for `auth/too-many-requests` as in #37).
- Use a throwaway helper to save 500 fake artworks into a test account (the same one as #36) and delete that account, so the batch loop runs more than once. Use a second test account, never your main one.
- No Cloud Functions, so no server-side cascade; everything runs in the client under the rules (Doc §1.4).

## Links & Research

**Built on (earlier issues):**
- #26: the sheet, its non-dismissible state and the mock `deleteAccount` with the same step order
- #34: `ensureUserDoc`, `useUserDoc().detach()`
- #36: the 500-item test data helper and how saved documents are read
- #6: the persister's AsyncStorage key
- #10: `mapAuthError`

**Project docs:**
- Documentation §5.8 (the sequence), §7.9, §9.3
- Firebase guide §9 ("Keep in mind")

**External docs:**
- [Firebase: Delete data from Firestore](https://firebase.google.com/docs/firestore/manage-data/delete-data): deleting documents and why there is no collection delete in the client
- [Firebase: Transactions and batched writes](https://firebase.google.com/docs/firestore/manage-data/transactions): the 500-operation limit per batch
- [Firebase: Manage users (delete a user, re-authenticate)](https://firebase.google.com/docs/auth/web/manage-users): `deleteUser`, `requires-recent-login`
- [AsyncStorage docs](https://react-native-async-storage.github.io/async-storage/): removing the persisted cache key

---

## Acceptance Criteria

- [ ] With `live`, deleting a test account removes its `savedArtworks`, its `users/{uid}` document and its auth user (checked in the console), lands on Login and shows "Your account was deleted."
- [ ] Deleting an account with 500 saved artworks works and runs more than one batch
- [ ] A wrong password shows "Password is incorrect." and nothing is deleted
- [ ] A network failure in the middle (airplane mode during step 2 or 4) shows "Couldn't delete your account. Try again." and a second attempt finishes the job
- [ ] The same email can register again afterward and starts with an empty Saved tab
- [ ] No permission errors or state-update warnings appear in the log during or after the deletion
- [ ] The persisted query cache is removed from AsyncStorage
- [ ] The `// TODO` for #38 is gone; `pnpm check` passes

---

## B8-06: Log Out & Session Persistence

`batch:B8` `type:be` `size:S`

## Description

Make "Log out" really end the Firebase session: stop the listeners, sign out, and clear the query cache. Then verify that sessions survive an app restart and that logging out cannot leave a half-finished write behind.

**Reference:** Doc §3.1, §5.4 (log out). Firebase guide §3 (persistence).

---

## Implementation Notes

- **Where:** the real `signOut()` in the auth provider (#34) and the Profile "Log out" row (#24). Replaces `// TODO: wire to Firebase signOut (B8-06)`.
- **Order:** (1) call `detach()` from `useUserDoc` (#34); (2) wait for pending writes with `waitForPendingWrites(db)`, capped at about 3 seconds so being offline never blocks the logout (a heart tapped a moment ago must finish before the user loses permission to write); (3) `signOut(auth)`; (4) `queryClient.clear()`. The protected routes then send the user to Login (#6).
- **Persistence check** on a real device: sign in, kill the app, reopen (still signed in, no flash of Login, saved ids correct); log out, kill the app, reopen (Login); airplane mode on, reopen while signed in (the app still opens to Home).
- Make sure nothing from the previous user shows for the next one: sign in as a second account right after logging out and check Home, Saved and Profile.

## Links & Research

**Built on (earlier issues):**
- #24: the Log out row and its mock behavior
- #34: the auth provider, `useUserDoc().detach()`
- #35: the writes that may still be pending
- #6: the query client and the route guard

**Project docs:**
- Documentation §3.1, §5.4
- Firebase guide §3 (`initializeAuth` and AsyncStorage persistence)

**External docs:**
- [Firebase: Manage users (sign out)](https://firebase.google.com/docs/auth/web/manage-users): `signOut`
- [Firebase: Auth state persistence](https://firebase.google.com/docs/auth/web/auth-state-persistence): what survives a restart
- [Firebase: `waitForPendingWrites`](https://firebase.google.com/docs/reference/js/firestore_.md#waitforpendingwrites): finishing queued writes before signing out
- [TanStack Query: `queryClient.clear`](https://tanstack.com/query/v5/docs/reference/QueryClient): clearing the cache

---

## Acceptance Criteria

- [ ] With `live`, "Log out" lands on Login, and a new sign-in as another account shows none of the first account's saves, profile or cache
- [ ] The session survives an app restart, and a logged-out app restarts on Login
- [ ] A heart tapped just before logging out is written before the sign-out (checked in the console)
- [ ] Logging out offline does not hang the button for more than the cap
- [ ] No permission errors appear in the log after logging out
- [ ] The `// TODO` for #39 is gone; `pnpm check` passes

---

## B8-07: Rules, Indexes & Go Live

`batch:B8` `type:be` `size:S`

## Description

Prove that the security rules and indexes already in the project do what the documentation says, check that the app stays inside the free Spark plan, and make real Firebase the default. After this issue, the backend phase is done and B9 can clean up the mocks.

**Reference:** Doc §1.4, §5.6, §5.7. Firebase guide §5, §6, §7.

---

## Implementation Notes

- **Rules Playground** (Firebase console → Firestore → Rules → Rules Playground). Run each case and record the result in the PR:

  | Case                                                                 | Expected |
  | -------------------------------------------------------------------- | -------- |
  | Signed in as A: read and write `users/A`                             | Allowed  |
  | Signed in as A: read and write `users/A/savedArtworks/Q1`            | Allowed  |
  | Signed in as A: read or write `users/B` and `users/B/savedArtworks/Q1` | Denied |
  | Signed out: read or write `users/A`                                  | Denied   |
  | Signed in as A: read or write any other path, such as `foo/bar`      | Denied   |

  Check that `firestore.rules` in the repo is exactly what is deployed (`pnpm deploy:rules` if not). Note one known limitation in the PR: the rules let a user write any field on their own documents (Doc §5.7 is deliberately simple for v1).
- **Indexes.** In the console (Firestore → Indexes) confirm the three composite indexes on `savedArtworks` are **Enabled** and match `firestore.indexes.json` (`arrayConfig: "CONTAINS"`). Then run all four Saved query states from the app with real data (#36) and confirm none returns a missing-index error. If one does, add the index to the file and run `pnpm deploy:indexes`.
- **Spark plan check.** Estimate Firestore reads, writes and listener usage for a typical session (open the app, browse Home, save five artworks, open Saved) from the console's Usage tab, compare with the free daily quota, and write the numbers in the PR. Confirm there is no Cloud Storage, no Cloud Functions and no billing card attached.
- **Go live.** Change the default of `EXPO_PUBLIC_FIREBASE_SOURCE` to `live` in the config and `.env.example`. Keep `mock` available until #41.
- **Docs.** Update `docs/guides/firebase.md`: replace the test section with how to run the app against real Firebase, how to read the Rules Playground results, and the new-computer steps. Mention the `live` default in `docs/guides/scripts.md`.
- Run a full pass on a real device with real Wikidata and real Firebase: register, browse, save, search saved, change password, log out, log in, delete a second test account.

## Links & Research

**Built on (earlier issues):**
- #34 to #39: every real Firebase path being verified
- #36: the four Saved query states and the three indexes
- #33: `live` is already the default for Wikidata
- #6, #27: the smoke test this repeats against real data

**Project docs:**
- Documentation §1.4 (Spark plan, no server code), §5.6, §5.7
- Firebase guide §5 (rules), §6 (indexes), §7 (CLI and deploy)
- Scripts guide (`deploy:rules`, `deploy:indexes`, `deploy:firestore`)

**External docs:**
- [Firebase: Get started with Security Rules](https://firebase.google.com/docs/firestore/security/get-started): reading and testing the rules
- [Firebase: Test rules in the Rules Playground](https://firebase.google.com/docs/rules/simulator): how the simulator works
- [Firebase: Index types and management](https://firebase.google.com/docs/firestore/query-data/indexing): index status in the console
- [Firebase: Usage and limits](https://firebase.google.com/docs/firestore/quotas): the free-tier daily quotas
- [Firebase: Pricing](https://firebase.google.com/pricing): what the Spark plan includes

---

## Acceptance Criteria

- [ ] Every Rules Playground case in the table gives the expected result, and the results are in the PR
- [ ] The deployed rules and indexes match the repo files
- [ ] All three composite indexes are Enabled, and the four Saved query states run with no index error
- [ ] The PR has the Spark plan usage estimate and confirms no Cloud Functions, Cloud Storage or billing card
- [ ] `live` is the default source for Firebase and `.env.example` shows it; `mock` still works when set
- [ ] A full real-device pass with real Wikidata and real Firebase works end to end
- [ ] `docs/guides/firebase.md` and `docs/guides/scripts.md` are updated; `pnpm check` passes


---

# B9 · Polish & Release: issues

Milestone: **B9 · Polish & Release**. Labels: `batch:B9`, `type:polish`, plus `size:*` as listed per issue.

These issues remove the scaffolding built in B1 to B8, harden the app against real conditions (offline, slow Wikidata, odd data), and prepare the Android release. Screens do not change visually except where an issue says so. No design screenshots are needed; #45 needs the icon and splash artwork from Claude Design (listed in that issue).

**Suggested order:** #41, #42, #43, #44, #45, #46. #46 is last and is the sign-off for the whole project.

**Extra batch.** Navigation, tab bar design and icons are planned as a separate batch after B9 (not part of these issues). If it changes the tab bar or icons, repeat the #44 contrast and target-size checks on the result.

| ID    | Title                                   | Type   | Size | Depends on          |
| ----- | --------------------------------------- | ------ | ---- | ------------------- |
| B9-01 · #41 | Remove Mocks, Toggles & Dead Code       | polish | M    | #33, #40        |
| B9-02 · #42 | Edge Cases: Offline, Slow & Odd Data    | polish | L    | #41               |
| B9-03 · #43 | Performance Pass                        | polish | M    | #41               |
| B9-04 · #44 | Accessibility Pass                      | polish | M    | #41               |
| B9-05 · #45 | App Icon, Splash & Version Sync         | polish | S    | none (artwork)      |
| B9-06 · #46 | Final QA & Release Build                | polish | M    | #41 to #45      |

---

## B9-01: Remove Mocks, Toggles & Dead Code

`batch:B9` `type:polish` `size:M`

## Description

Everything that existed only to let the front end run without a backend is deleted: mock data, mock auth, mock saved store, fake latency and the three environment switches. After this issue the app has one code path. Doing it first means the later issues test the app that will actually ship.

**Reference:** Doc §8 (data layer), Doc §10 (scripts). #4, #33, #40 (where the switches were introduced and flipped).

---

## Implementation Notes

- **Switches to remove:** `EXPO_PUBLIC_MOCK_MODE` (#4), `EXPO_PUBLIC_WIKIDATA_SOURCE` (#33), `EXPO_PUBLIC_FIREBASE_SOURCE` (#40). Delete them from the code, `.env.example`, `docs/guides/scripts.md` and any README mention.
- **Keep the `live` branch only.** In each `features/*/api.ts`, delete the mock body and the `if (source === "mock")` branch; the function signature, Zod parsing and query keys stay exactly as they are.
- **Fixtures.** Delete `src/mocks/` (or wherever #4 put the fixtures, wire-format SPARQL bindings and the fake latency helper). Keep anything that is also used by tests, and move it to a test-only folder.
- **Mock auth and saved store.** Remove the mock `AuthProvider`, the mock user (`claude@giverny.fr`) and the in-memory saved store from #14.
- **Sweep.** Search the repo for `TODO`, `FIXME`, `mock`, `fixture`, `fake`, `B1-`, `B3-`, `B7-`, `B8-` comments and `console.log`. Resolve or delete each one; a TODO that is still valid becomes a GitHub issue and the comment is removed.
- **Unused code.** Run `pnpm deps:check` (knip or the project's equivalent) and remove unused exports, files and dependencies. If a dependency is removed, run `pnpm install` and confirm `pnpm doctor` still passes.
- Do **not** remove the Zod row schemas or the "drop bad rows" behavior; those are production code (Doc §8.4).

## Links & Research

**Built on (earlier issues):**
- #4: where the mock layer, fixtures and `EXPO_PUBLIC_MOCK_MODE` came from
- #33: Wikidata default flipped to `live`
- #40: Firebase default flipped to `live`
- #14, #6: mock saved store and mock auth being removed

**Project docs:**
- Documentation §8 and §10
- Scripts guide (the "Mocks" section is deleted by this issue)

**External docs:**
- [Expo: Environment variables](https://docs.expo.dev/guides/environment-variables/): how `EXPO_PUBLIC_*` values are inlined at build time
- [Knip: Getting started](https://knip.dev/): finding unused files, exports and dependencies (use whichever tool `deps:check` runs)

---

## Acceptance Criteria

- [ ] None of the three `EXPO_PUBLIC_*` switches appears in code, `.env.example` or docs
- [ ] No mock fixtures, mock auth or fake-latency helper remains in `src/`
- [ ] A search for `TODO`, `FIXME` and `console.log` in `src/` returns nothing (or only items linked to an open GitHub issue)
- [ ] `pnpm deps:check` reports no unused files, exports or dependencies
- [ ] All ten flows of the #27 smoke matrix still work against the real services
- [ ] `pnpm check` and `pnpm doctor` pass

---

## B9-02: Edge Cases: Offline, Slow & Odd Data

`batch:B9` `type:polish` `size:L`

## Description

The app is verified against everything that goes wrong outside the happy path: no network, a Wikidata that is slow or down, Firestore writes made offline, and artworks with missing or very long data. The goal is that no screen ever shows a blank area, a crash or an English error code.

**Reference:** Doc §8.4 (data rules), §8.6 (errors), §6.10 (formatting helpers), Doc §5.8 (missing data). #13, #20, #23 (existing error states).

---

## Implementation Notes

Test each case on the device and write the result in the PR (what you saw, and what you changed).

- **Offline.**
  - Turn on airplane mode and open each of Home, Art View, Saved and Profile. Every screen shows its existing error state with "Try again" (#13, #20, #23); none shows a spinner forever. Wikidata calls already time out at 20 s (#28); if a screen waits longer than that, fix it.
  - Restore the network and tap "Try again": the screen recovers without restarting the app. If TanStack Query does not refetch by itself, wire `onlineManager` with `expo-network` (see links).
  - **Cached data.** With the AsyncStorage persister (#33), previously loaded Home feed and artwork details show while offline. Check that the Saved list also opens offline from the Firestore cache.
- **Saving while offline.** Firestore queues the write and syncs it when the connection returns. Check that the heart fills instantly, that the write lands once the network is back, and that nothing duplicates. Decide what the Toast says (the existing "Saved" copy is fine) and write the decision in the PR. Make sure the **log out** flow (#39) still finishes: it waits for pending writes for at most 3 s, then signs out.
- **Slow Wikidata.** Throttle the connection (Android developer settings or a throttling proxy). Skeletons stay up to the timeout, then the error state shows. The 429 and 5xx retry rules from #28 are not bypassed.
- **Odd data.** Check each case with a real or hand-made entity and fix what breaks:
  - Very long title (three or more lines) in the feed card, Art View and the Saved masonry pin: truncate where the UI spec truncates, wrap where it wraps, no overflow
  - Missing image: the placeholder shows (not a broken icon)
  - Missing artist, missing year, missing medium or dimensions: the row or line is omitted, never "undefined" or "null"
  - Year before 1000 or BCE; artist with no death date (living): `formatYear` and `formatLifespan` (Doc §6.10) give the right text
  - Artist with several occupations: "Painter · Sculptor" and it fits on one line or truncates
  - Artwork that is in a list but whose detail query returns nothing: the "Artwork not found" state (#20)
  - Search term with special characters (quotes, `\`, emoji, only spaces): no SPARQL error, no crash (#31 escaping)
- **Empty and error copy** is unchanged unless it was wrong; any copy change is also made in the UI spec.

## Links & Research

**Built on (earlier issues):**
- #13, #20, #23: the loading, error and empty states being tested
- #28: Wikidata client timeout, retry and `WikidataError`
- #31: search escaping
- #33: query cache persistence and cache rules
- #35, #39: offline saves and log out waiting for pending writes

**Project docs:**
- Documentation §6.10 (formatting helpers), §8.4, §8.6
- UI spec: truncation rules in the card and pin sections
- Firebase guide §9 (offline behavior notes)

**External docs:**
- [TanStack Query: Network Mode](https://tanstack.com/query/latest/docs/framework/react/guides/network-mode): what queries do while offline
- [TanStack Query: onlineManager](https://tanstack.com/query/latest/docs/framework/react/react-native): connecting the online state in React Native
- [Expo: Network](https://docs.expo.dev/versions/latest/sdk/network/): `expo-network` for connectivity state
- [Firebase: Access data offline](https://firebase.google.com/docs/firestore/manage-data/enable-offline): pending writes and the local cache
- [Wikidata Query Service: User manual](https://www.mediawiki.org/wiki/Wikidata_Query_Service/User_Manual): timeouts and limits
- [Firestore: `waitForPendingWrites`](https://firebase.google.com/docs/reference/js/firestore_#waitforpendingwrites)

---

## Acceptance Criteria

- [ ] In airplane mode, all four tabs and Art View show an error or cached state; none hangs; "Try again" recovers after the network returns
- [ ] An artwork saved offline appears in Saved after reconnecting, exactly once
- [ ] Log out while offline completes within about 3 s
- [ ] Every "odd data" case above displays correctly; no "undefined", "null", broken image or overflow
- [ ] Searching `"`, `\`, an emoji and a string of spaces never throws or shows a raw error
- [ ] Slow connection shows skeletons, then the error state at the timeout
- [ ] The PR lists each case and its result
- [ ] `pnpm check` passes

---

## B9-03: Performance Pass

`batch:B9` `type:polish` `size:M`

## Description

Scrolling, image loading and screen transitions are checked on a real mid-range Android phone in a **release-like** build, and obvious problems are fixed. The aim is a smooth feed, a masonry that does not jump, and no unneeded network calls.

**Reference:** Doc §6.1 (feed), §6.8 (masonry), §8.5 (cache rules). #12, #21, #33.

---

## Implementation Notes

- **Measure first.** Run the app in Expo Go and note anything that stutters. Dev mode is slower than release, so treat only obvious problems as real; confirm in the release build from #46 if unsure. Write the findings in the PR before fixing.
- **Lists.**
  - Home feed (FlashList): stable `keyExtractor` (the QID), no inline objects or functions as props on the card, card wrapped in `React.memo` with a comparison that fits its props, and `drawDistance` left at the default unless a gap is visible.
  - Saved masonry (FlashList v2 `masonry`): confirm pins do not jump when images load (the placeholder ratio is 4:5 and the real ratio comes from `onLoad`, #2 decision; if the jump is visible, keep the ratio per item in state and update once).
- **Images (expo-image).** Use `cachePolicy="memory-disk"`, request Commons thumbnails at the right width (#33) rather than the original file, set `recyclingKey` inside lists, and use the blur or colour placeholder from the UI spec.
- **Network.** Check with the network inspector that: search is debounced (350 ms) and cancelled when the term changes, a screen does not refetch on every focus (`staleTime` as set in #33), and Art View reuses the seeded data (#20) before asking Wikidata.
- **Re-renders.** Use React DevTools profiler on Home while typing in search and while the hero collapses (#15). The scroll animation must run on the UI thread (Reanimated), with no state updates per frame.
- **Startup.** Time from tapping the icon to Home content. If it is slow, look first at what runs before the splash is hidden (#6): only fonts and the auth state should block it.
- Fix what the measurements show; do not optimize things that are not a problem.

## Links & Research

**Built on (earlier issues):**
- #12, #15: feed list and hero collapse animation
- #21: masonry
- #33: cache rules, `staleTime`, Commons thumbnails
- #20: seeding Art View from list data

**Project docs:**
- Documentation §6.1, §6.8, §8.5
- Theming guide (animation values if any are listed)

**External docs:**
- [FlashList: Performance](https://shopify.github.io/flash-list/docs/fundamentals/performance): memo, keys, avoiding inline props
- [FlashList: Masonry layout](https://shopify.github.io/flash-list/docs/guides/masonry)
- [expo-image](https://docs.expo.dev/versions/latest/sdk/image/): `cachePolicy`, `recyclingKey`, placeholders
- [Reanimated: Performance](https://docs.swmansion.com/react-native-reanimated/docs/guides/performance/)
- [React Native: Performance overview](https://reactnative.dev/docs/performance)
- [TanStack Query: Important defaults](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults): `staleTime`, refetch triggers

---

## Acceptance Criteria

- [ ] The PR lists what was measured, on which phone, and what was changed
- [ ] Home scrolls without visible stutter through at least 60 cards
- [ ] Saved masonry does not jump when images load, with at least 30 saved artworks
- [ ] Typing in search sends one request per pause, not one per key; changing the term cancels the old request
- [ ] Opening a screen from a card shows the seeded content immediately (no skeleton flash for data already known)
- [ ] The hero collapse runs without JS-thread state updates per frame
- [ ] `pnpm check` passes

---

## B9-04: Accessibility Pass

`batch:B9` `type:polish` `size:M`

## Description

The app is made usable with TalkBack and for people with low vision or large text. Every interactive element has a label, a minimum 44 dp touch target and enough contrast, and nothing breaks at the largest font size.

**Reference:** UI spec (colour tokens and sizing), Doc §6 (components). #8, #14, #19, #24.

---

## Implementation Notes

- **Labels.** Every `Pressable` and icon-only button has `accessibilityLabel` (or `aria-label`) and `accessibilityRole`. Check at least: back buttons (#9, #19), `HeartButton` (label changes: "Save artwork" / "Remove from saved"; use `accessibilityState={{ selected }}`), the search clear button, filter chip, movement sheet rows, Profile `SettingsRow` entries, password show/hide toggle, and the tab bar items.
- **Images.** Artwork images get a label like "<title> by <artist>"; purely decorative images (avatar background, placeholders) are hidden from TalkBack.
- **Forms.** Each field in Login, Register and the two sheets is announced with its label; an error under a field is announced when it appears (`accessibilityLiveRegion="polite"` on `FormError`, #8). Focus moves to the first invalid field after a failed submit.
- **Toast** (#14) uses a live region so "Saved" is announced.
- **Touch targets.** Every tappable element is at least 44×44 dp. Where the visual is smaller (heart, close, back), extend with `hitSlop` rather than changing the design.
- **Contrast.** Check text and icon colours against their backgrounds for 4.5:1 (text) and 3:1 (large text, icons) with a contrast checker. The likely weak spots are `text-muted` on `bg-default`, placeholder text, and text over images (overlay gradient). If a token fails, change it in `src/theme.css` **and** the UI spec so they stay the same.
- **Font scale.** Set the phone's font size to the largest setting and walk through every screen. Text may wrap or truncate where the UI spec allows, but no button text is cut off and no screen becomes unusable. Where fixed heights cause clipping, use `minHeight`.
- **TalkBack walkthrough.** With TalkBack on, complete: log in, open an artwork, save it, open Saved, change password, log out. Reading order must follow the visual order; the movement sheet traps focus while open.
- Record the results in the PR as a short table (screen, issue found, fix).

## Links & Research

**Built on (earlier issues):**
- #8: `FormField`, `FormError`, primary `Button`
- #14: `HeartButton`, `Toast`
- #16: `MovementSheet` and `Chip`
- #19: `ArtViewTopBar`
- #24, #25: `SettingsRow`, `Avatar`, `AppSheet`
- #7: tab bar items

**Project docs:**
- UI spec: colour tokens, sizes, spacing
- Theming guide: token names and `src/theme.css`

**External docs:**
- [React Native: Accessibility](https://reactnative.dev/docs/accessibility): labels, roles, state, live regions
- [Android: Touch target size](https://support.google.com/accessibility/android/answer/7101858): the 48 dp guidance (this project uses 44 as the minimum)
- [WCAG 2.2: Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [HeroUI Native docs](https://heroui.com/docs/native): accessibility notes per component
- [Expo: Accessibility (testing with TalkBack)](https://docs.expo.dev/guides/accessibility/)

---

## Acceptance Criteria

- [ ] Every icon-only control has a label and a role; the heart announces its saved state
- [ ] All tappable elements are at least 44×44 dp (visual size unchanged where needed, using `hitSlop`)
- [ ] Text and icon contrast meets 4.5:1 / 3:1; any token change is applied to both `src/theme.css` and the UI spec
- [ ] Form errors and the Toast are announced by TalkBack
- [ ] The TalkBack walkthrough above completes with a sensible reading order
- [ ] At the largest system font size no screen is clipped or unusable
- [ ] The PR contains the results table
- [ ] `pnpm check` passes

---

## B9-05: App Icon, Splash & Version Sync

`batch:B9` `type:polish` `size:S`

## Description

The app gets its final icon, adaptive icon and splash screen, and the version number is the same everywhere it appears.

**Artwork needed from Claude Design** (export these before starting):
- App icon, 1024×1024 PNG, no transparency, no rounded corners (the system masks it)
- Android adaptive icon foreground, 1024×1024 PNG with transparent background; keep the logo inside the centre safe zone (about 66%, roughly 660 px)
- Adaptive icon background colour (hex), or a 1024×1024 background image
- Monochrome icon (optional, for Android 13 themed icons), same safe zone
- Splash image (the logo, transparent PNG) and the splash background colour

**Reference:** Doc §2 (stack), Setup history (current `app.json`), Doc §9.1 (version). #6 (splash held until fonts and auth are ready).

---

## Implementation Notes

- Put the files in `assets/images/` and point `app.json` / `app.config` at them: `icon`, `android.adaptiveIcon` (`foregroundImage`, `backgroundColor`, optional `monochromeImage`) and the `expo-splash-screen` plugin config (image, `backgroundColor`, `imageWidth`).
- The splash colour matches the first screen's background so there is no flash on handoff (#6 hides the splash only after fonts and auth state are ready).
- **Name and package.** Check `name` ("Monetaur"), `slug`, `scheme` and `android.package` are final. The package cannot be changed after a store release.
- **Version sync.** The version is shown in Profile (if the UI spec has it), set in `app.json` (`version`, `android.versionCode`), and in `package.json`. Make all three agree, and read the displayed value from `expo-constants` rather than typing it.
- Remove unused default Expo assets.
- Note: the Expo Go app shows its own icon and splash. To see the real ones, check in a development or preview build (#46); until then verify with the Expo icon preview or on the build.

## Links & Research

**Built on (earlier issues):**
- #6: how the splash is held and hidden
- #1: theme tokens (use the same background colour)
- #24: Profile version row, if present

**Project docs:**
- Documentation §2 and §9.1
- Setup history (current `app.json`)
- Theming guide (colour tokens)

**External docs:**
- [Expo: Splash screen and app icon](https://docs.expo.dev/develop/user-interface/splash-screen-and-app-icon/): sizes, safe zones, plugin options
- [Android: Adaptive icons](https://developer.android.com/develop/ui/views/launch/icon_design_adaptive): safe zone and masking
- [Expo: `expo-constants`](https://docs.expo.dev/versions/latest/sdk/constants/): reading the app version
- [Expo: App config](https://docs.expo.dev/versions/latest/config/app/)

---

## Acceptance Criteria

- [ ] App icon, adaptive icon (foreground and background) and splash are the final designs and render correctly in a preview build; the adaptive icon is not cropped by a circle or squircle mask
- [ ] The splash background matches the first screen (no colour flash)
- [ ] `name`, `slug`, `scheme` and `android.package` are final
- [ ] The version in `app.json`, `package.json` and the app (if shown) is identical
- [ ] No unused default assets remain
- [ ] `pnpm check` and `pnpm doctor` pass

---

## B9-06: Final QA & Release Build

`batch:B9` `type:polish` `size:M`

## Description

The final check of the whole project on a **physical Android device**, a release build, and the last update of the documentation. This issue closes the project: when its criteria are met, the app is considered finished.

**Reference:** Doc §10 (scripts), #27 (the smoke matrix used here again). All previous batches.

---

## Implementation Notes

- **Checks.** Run in this order and fix anything that fails: `pnpm check` (lint, types, format), `pnpm deps:check`, `pnpm doctor`, then `pnpm build:android` (the project's build script; see the Scripts guide for the EAS profile or local build it uses).
- **Install the build** on a physical phone (not an emulator) and run the full matrix:
  - The ten flows from #27, now against real services
  - Create a brand-new account (new email), save five artworks from at least two movements, use Saved search and the movement filter, change password, log out, log in with the new password, delete the account, and confirm the Authentication user, `users/{uid}` and all `saved` documents are gone in the console
  - Cold start with and without network; kill and reopen the app while signed in
  - The edge cases and accessibility checks of #42 and #44 once more on the release build
- **Firebase usage.** In the console, check reads, writes and storage against the Spark limits (#40 estimate); note the numbers in the PR.
- **Secrets.** Confirm no secrets are committed: `.env` is ignored, only `EXPO_PUBLIC_*` public Firebase config is in the build, and the Firestore rules (#40) are published.
- **Docs.** Update the README (what the app is, how to run it, scripts, stack, link to the docs), mark the project status in `documentation.md`, remove anything that still describes the mocks, and make sure the guides match the code. Add a "Known limitations" list for anything deferred (for example iOS, offline editing, username uniqueness).
- **Wrap-up.** Close this milestone, tag the release commit (`v1.0.0`, matching #45), and list any remaining ideas as new GitHub issues in a "Backlog" milestone.

## Links & Research

**Built on (earlier issues):**
- #27: the 10-flow smoke matrix
- #38, #40: account deletion check, rules and Spark usage estimate
- #41 to #45: everything checked again here

**Project docs:**
- Documentation §10 (scripts) and the whole document for the final status update
- Scripts guide (build commands)
- Firebase guide (rules, indexes, usage)
- Setup history (what to update in the history if the setup changed)

**External docs:**
- [Expo: Build your project for app stores / APK](https://docs.expo.dev/build/setup/): EAS Build, profiles, installing a build
- [Expo: Build APKs for Android](https://docs.expo.dev/build-reference/apk/): preview profile that outputs an installable APK
- [Expo: `expo-doctor`](https://docs.expo.dev/develop/tools/#expo-doctor)
- [Firebase: Usage and billing / Spark limits](https://firebase.google.com/docs/firestore/quotas)
- [Firebase: Security rules](https://firebase.google.com/docs/firestore/security/get-started)
- [Semantic Versioning](https://semver.org/)

---

## Acceptance Criteria

- [ ] `pnpm check`, `pnpm deps:check`, `pnpm doctor` and `pnpm build:android` all pass
- [ ] The release build installs and runs on a physical Android phone
- [ ] The full matrix above passes, including create, save, search, change password, log out, log in and delete account, with the console confirming everything is deleted
- [ ] Cold start works with and without network
- [ ] Firebase usage is recorded in the PR and is within the Spark limits
- [ ] No secrets are committed and the Firestore rules are published
- [ ] README and documentation are updated; "Known limitations" is listed
- [ ] The release commit is tagged `v1.0.0`; the B9 milestone is closed


---

# B10 · Shared Components: issues

Milestone: **B10 · Shared Components**. Labels: `batch:B10`, `type:component`, plus `size:*` as listed per issue.

**What this batch is.** A standing batch for the reusable components. Each issue describes one component's **final API** and links to the issues that created it and the ones that use it. It is not a build-everything-first batch: the components were already created inside the screen issues of B1 to B6 (the rule from the planning stage). A B10 issue is opened **when one of these happens**:

1. A second screen needs the component and the first version does not fit it (extend)
2. Two components turn out to do the same job (merge)
3. A screen issue built it with a different API than the one below (align)

If the component already matches the API, close the issue with a short comment. New component issues that come up during development are added as B10-16 and above. B10-14 and B10-15 are the app frame and the navigation shell rather than components.

**Rules for every component issue**
- Generic components live in `src/shared/components/ui/`; components that know about artworks, movements or saved data live in `src/features/<feature>/components/`.
- Props are typed, with no `any` and no styling props that bypass the tokens in `src/theme.css`. Look comes from the UI spec; behavior and data from the documentation (precedence rule).
- Renaming or moving a component updates its imports everywhere in the same PR, so `pnpm check` stays green.
- Where a screen issue in B2 to B6 names the old component, leave that issue as it is (it is history) and note the new name in the PR.

**Where things stand today.** Names in the "Created by" lines are the names used in the B1 to B6 issues. Where this batch uses a new name, the "Name change" line says so.

| ID     | Title                              | Type      | Size | Created by (existing issues)           |
| ------ | ---------------------------------- | --------- | ---- | -------------------------------------- |
| B10-01 · #47 | Form (Auth & Sheet Forms)          | component | M    | #8, #9, #25, #26             |
| B10-02 · #48 | Hero (Left, Visual, Icon)          | component | L    | #12, #13, #21, #8, #24      |
| B10-03 · #49 | SearchBar                          | component | M    | #15, #22                           |
| B10-04 · #50 | MovementsSheet                     | component | S    | #16, #22                           |
| B10-05 · #51 | ArtworkImage                       | component | M    | #19, #12, #21, #17, #24      |
| B10-06 · #52 | ArtworkCollection (Feed & Masonry) | component | L    | #12, #13, #21, #23, #17      |
| B10-07 · #53 | ListRow                            | component | M    | #17, #16, #24                    |
| B10-08 · #54 | ArtworkInfo                        | component | S    | #19, #20                           |
| B10-09 · #55 | BottomSheet                        | component | S    | #16, #25                           |
| B10-10 · #56 | Section                            | component | S    | #17                                  |
| B10-11 · #57 | BottomTabBar                       | component | S    | #7                                  |
| B10-12 · #58 | TopBar                             | component | S    | #19, #9                           |
| B10-13 · #59 | Toast                              | component | S    | #14                                  |
| B10-14 · (new) | App Container (Root Frame)            | component | M    | #6, #7, #8, #14                    |
| B10-15 · (new) | Navigation Shell                   | component | M    | #6, #7, #9, #11, #18, #19         |

---

## B10-01: Form (Auth & Sheet Forms)

`batch:B10` `type:component` `size:M`

## Description

One `Form` component for Login, Register, Change password and Delete account. Every one of them is a stack of fields, a main button, and optionally a second action, a footer link and a form-level error. Login and Register become one `AuthForm` with different field lists; the two account sheets use the same `Form` inside a `BottomSheet` (#55).

**Created by:** #8 (Login: `FormField`, `FormError`, primary `Button`), #9 (Register), #25 (Change Password sheet), #26 (Delete Account sheet).
**Used by:** Login, Register, Profile sheets.

---

## Implementation Notes

| Prop              | Type                                        | Notes                                                              |
| ----------------- | ------------------------------------------- | ------------------------------------------------------------------ |
| `fields`          | `FieldConfig[]`                             | `name`, `label`, `type` (`text`, `email`, `password`), `helper`    |
| `submit`          | `{ label; variant: "primary" \| "destructive"; loadingLabel? }` | Button shows the HeroUI `Spinner` while submitting (#8)         |
| `secondaryAction` | `{ label; onPress }` (optional)             | Ghost button, for example "Cancel"                                 |
| `footerLink`      | `{ text; linkLabel; onPress }` (optional)   | "Don't have an account? Sign up"                                   |
| `formError`       | `string \| null`                            | Shown in `FormError` above the submit button (copy from `mapAuthError`, #10) |

- **Do not hide TanStack Form behind a config object.** Field errors, touched state and Zod validation (Doc §6.x, #8) must stay typed per form. Use TanStack Form's form composition (`createFormHook` with `FormField` as a field component) so each form keeps its own typed `useAppForm`; `Form` only lays out the stack, the buttons, the footer link and the form error.
- Password fields have the eye toggle, **one** implementation inside the field (#8).
- `AuthForm` takes `mode: "login" | "register"` and picks the field list, the schema, the submit label and the footer link. The behavior after success (navigation, #11) stays in the screen.
- The account sheets pass their own schema and `onSubmit`; they do not change the layout.
- Keyboard: pressing "next" moves to the following field, "done" on the last one submits; the sheet or screen scrolls so the focused field stays visible.
- Existing copy, errors and validation messages do not change.

## Linked Issues

- **Refactors (replaced or aligned by this issue):** #8 Login View; #9 Register View; #25 Change Password Sheet; #26 Delete Account Sheet
- **Used by:** #8 Login View; #9 Register View; #25 Change Password Sheet; #26 Delete Account Sheet
- **Related:** #10 Auth Error Mapping; #11 Auth Navigation & Back Rules; #34 Firebase Auth & User Document; #37 Change Password (Firebase); #38 Hard Delete Account
- **Other B10 issues:** #55 BottomSheet; #60 Small Building Blocks
- **Closed by:** PR (add `Closes #n` when it opens)

## Links & Research

**Built on (earlier issues):** #8, #9, #10 (`mapAuthError`), #11, #25, #26, #34, #37, #38 (the real submit handlers)
**Project docs:** Documentation §6 (forms and validation); UI spec (form, button and field sections)
**External docs:**
- [TanStack Form: Form composition](https://tanstack.com/form/latest/docs/framework/react/guides/form-composition)
- [TanStack Form: Validation with Zod](https://tanstack.com/form/latest/docs/framework/react/guides/validation)
- [HeroUI Native docs](https://heroui.com/docs/native): TextField, Button, Spinner
- [React Native: `TextInput` (returnKeyType, onSubmitEditing)](https://reactnative.dev/docs/textinput)

---

## Acceptance Criteria

- [ ] Login and Register render through `AuthForm`; the two account sheets render through `Form`
- [ ] No form screen contains its own copy of the field stack, submit button, footer link or form-error layout
- [ ] Field errors and the form error appear in the same places and with the same copy as before
- [ ] Each form keeps typed values (no `any`) and Zod validation
- [ ] Keyboard "next" and "done" work; the focused field is never hidden by the keyboard
- [ ] `pnpm check` passes

---

## B10-02: Hero (Left, Visual, Icon)

`batch:B10` `type:component` `size:L`

## Description

One `Hero` component for the title area of every screen, with three layouts. The empty and error states (`EmptyState`) are the third layout, so every empty or error message is also a `Hero`. The Home scroll collapse stays a separate behavior (see notes), because only Home has it.

**Created by:** #12 (`AdaptiveHero`), #21 (`PageHero`), #13 (`EmptyState`), #8 (Login logo block), #24 (Profile avatar block).
**Name change:** `AdaptiveHero` + `PageHero` + `EmptyState` become `Hero`; `EmptyState` stays as an exported preset of `Hero` so call sites stay short.

---

## Implementation Notes

| Layout            | Props                                                                 | Used by                                                                 |
| ----------------- | --------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `left`            | `label?`, `title`, `subtitle?`, `loading?`                            | Home (three modes), Saved                                               |
| `centered-visual` | `visual` (Logo or Avatar element), `title?`/`tagline?`, `subtitle?`   | Login (logo + tagline), Profile (96 dp avatar + username + email)       |
| `centered-icon`   | `icon` (48 dp), `title`, `helper?`, `action?` (ghost `Button`)        | `EmptyState`: every empty and error state                               |

Content for the `left` layout, as in the designs:
- Home, Artist of the Day: `ARTIST OF THE DAY` / `Claude Monet` / `1840–1926 · Impressionism`
- Home, Movement: `MOVEMENT` / `Baroque`
- Home, Search: `SEARCH` / `Results for 'van'`
- Saved: `Saved` / `24 artworks`

- `loading` shows the skeleton version of the same layout with the same height, so nothing jumps when data arrives (#13, #23).
- **Collapse on scroll (Home only).** Keep it outside the component: a `useHeroCollapse(scrollY)` hook or a small `CollapsingHero` wrapper that animates the same `Hero` with Reanimated (#15). `Hero` itself has no scroll code.
- Text style classes (`typo-*`) come from the UI spec; do not add new sizes.
- Long titles: wrap or truncate as the UI spec says (checked again in #42).

## Linked Issues

- **Refactors (replaced or aligned by this issue):** #12 Home View: Artist of the Day; #13 Home Loading, Error & Empty States; #21 Saved View: Masonry & Count; #23 Saved Loading, Empty & Error States
- **Used by:** #8 Login View; #12 Home View: Artist of the Day; #16 Movement Mode & Movements Sheet; #17 Search Mode; #21 Saved View: Masonry & Count; #24 Profile View
- **Related:** #15 Search Bar & Hero Collapse; #18 Home Mode Transitions & Back Rules; #42 Edge Cases: Offline, Slow & Odd Data
- **Other B10 issues:** #51 ArtworkImage; #52 ArtworkCollection; #60 Small Building Blocks
- **Closed by:** PR (add `Closes #n` when it opens)

## Links & Research

**Built on (earlier issues):** #12, #13, #15 (collapse), #16 and #17 (mode texts), #21, #23, #8, #24
**Project docs:** Documentation §6 (Home modes, Saved header); UI spec (hero, empty state and profile sections)
**External docs:**
- [Reanimated: `useAnimatedScrollHandler`](https://docs.swmansion.com/react-native-reanimated/docs/scroll/useAnimatedScrollHandler/)
- [Uniwind docs](https://docs.uniwind.dev/): class names and typography utilities

---

## Acceptance Criteria

- [ ] Home (all three modes), Saved, Login, Profile and every empty and error state render through `Hero`
- [ ] `AdaptiveHero`, `PageHero` and the separate `EmptyState` implementation are gone (`EmptyState` remains only as a preset)
- [ ] The `loading` version has the same height as the loaded one
- [ ] The Home collapse still works and is not part of `Hero`
- [ ] Text matches the UI spec in all layouts; `pnpm check` passes

---

## B10-03: SearchBar

`batch:B10` `type:component` `size:M`

## Description

The pill-shaped search bar of Home and Saved: Layers button, `MovementChip`, text field and the Search / clear button. It opens the `MovementsSheet` (#50). Home and Saved use the same bar; only their settings differ.

**Created by:** #15 (component), #22 (second use on Saved).

---

## Implementation Notes

| Prop               | Type                                  | Notes                                                           |
| ------------------ | ------------------------------------- | --------------------------------------------------------------- |
| `placeholder`      | `string`                              | Home: "Search artworks, artists, movements" (Doc, decision)     |
| `query`            | `string`                              | Controlled                                                      |
| `onChangeQuery`    | `(q: string) => void`                 | Debouncing is done by the screen (`useDebouncedValue`, #17)   |
| `selectedMovement` | `Movement \| null`                    | Shows the `MovementChip`; the chip's x clears it                |
| `onOpenMovements`  | `() => void`                          | Layers button                                                   |
| `onClearMovement`  | `() => void`                          |                                                                 |
| `pinned`           | `boolean`                             | White 64 dp strip with shadow when the bar is stuck (#15)     |

- The bar never decides the mode rules (Home: movement and search are mutually exclusive; Saved: they combine). The screen does; the bar only shows what it is given.
- The right button shows Search when empty and clear when there is text, as designed.

## Linked Issues

- **Refactors (replaced or aligned by this issue):** #15 Search Bar & Hero Collapse
- **Used by:** #15 Search Bar & Hero Collapse; #22 Saved Search & Movement Filter
- **Related:** #16 Movement Mode & Movements Sheet; #17 Search Mode; #18 Home Mode Transitions & Back Rules
- **Other B10 issues:** #50 MovementsSheet; #60 Small Building Blocks
- **Closed by:** PR (add `Closes #n` when it opens)

## Links & Research

**Built on (earlier issues):** #15, #16, #17, #18 (mode rules), #22 (Saved), #50
**Project docs:** Documentation §6 (search); UI spec (search bar and its variants)
**External docs:**
- [React Native: `TextInput`](https://reactnative.dev/docs/textinput)
- [HeroUI Native docs](https://heroui.com/docs/native)

---

## Acceptance Criteria

- [ ] Home and Saved use the same `SearchBar`; there is no second search-bar implementation
- [ ] All variants in the UI spec (empty, typing, with movement chip, pinned) are reachable through props alone
- [ ] Layers opens the movements sheet; the chip's x clears the movement
- [ ] `pnpm check` passes

---

## B10-04: MovementsSheet

`batch:B10` `type:component` `size:S`

## Description

The list sheet opened from both search bars, now configured by props. Home shows each movement's date range on the right; Saved shows how many saved artworks are in each movement.

**Created by:** #16 (`MovementSheet`), #22 (counts on Saved).
**Name change:** `MovementSheet` becomes `MovementsSheet`.

---

## Implementation Notes

| Prop        | Type                                              | Notes                                            |
| ----------- | ------------------------------------------------- | ------------------------------------------------ |
| `title`     | `string`                                          |                                                  |
| `helper`    | `string`                                          | Short line under the title                       |
| `movements` | `{ movement: Movement; trailing: string }[]`      | `trailing` is dates (Home) or a count (Saved); the screen builds the text with `formatMovementRange` (Doc §6.10) |
| `selectedId`| `string \| null`                                  | Shows the check                                  |
| `onSelect`  | `(m: Movement) => void`                           | Selecting the selected row clears it, as in #16 |
| `onClear`   | `() => void`                                      | The right-hand "Clear" action of the title row   |

- Built from `BottomSheet` (#55) and `ListRow` (#53, movement use), so it contains no layout code of its own.

## Linked Issues

- **Refactors (replaced or aligned by this issue):** #16 Movement Mode & Movements Sheet
- **Used by:** #16 Movement Mode & Movements Sheet; #22 Saved Search & Movement Filter
- **Related:** #15 Search Bar & Hero Collapse
- **Other B10 issues:** #49 SearchBar; #53 ListRow; #55 BottomSheet
- **Closed by:** PR (add `Closes #n` when it opens)

## Links & Research

**Built on (earlier issues):** #16, #22, #53, #55
**Project docs:** Documentation §6.10; UI spec (movements sheet)
**External docs:** [Gorhom Bottom Sheet](https://gorhom.dev/react-native-bottom-sheet/) (only if that is what `AppSheet` uses; check #25)

---

## Acceptance Criteria

- [ ] Home and Saved open the same component with different `title`, `helper` and `trailing` values
- [ ] The component has no layout code that duplicates `BottomSheet` or `ListRow`
- [ ] Select, deselect and Clear behave as in #16 and #22
- [ ] `pnpm check` passes

---

## B10-05: ArtworkImage

`batch:B10` `type:component` `size:M`

## Description

One component for every image container: feed cards, masonry tiles, the Art View image, the round artist portraits in search results and the avatars. It reserves the space before the image loads, shows a placeholder, and offers a retry when loading fails.

**Created by:** #19 (extracted), #12 (feed card image), #21 (masonry tile), #17 (artist portrait), #24 (`Avatar`).

---

## Implementation Notes

| Prop          | Type                                         | Notes                                                              |
| ------------- | -------------------------------------------- | ------------------------------------------------------------------ |
| `uri`         | `string \| null`                             |                                                                    |
| `aspectRatio` | `number`                                     | **Always set**: 4:5 before the real ratio is known, then the ratio from `onLoad` (existing decision) |
| `shape`       | `"rounded" \| "circle"`                      | Circle for portraits and avatars                                   |
| `state`       | `"loaded" \| "loading" \| "error"` (derived inside, overridable) | Loading shows a skeleton; error shows the broken-image placeholder |
| `retry`       | `"button" \| "tap" \| "none"`                | Button on Art View, tap on cards, none on small portraits          |
| `onDoubleTap` | `() => void` (optional)                      | Adds the `HeartBurst` double-tap (#14)                           |
| `size`        | `number` (optional)                          | Fixed size for portraits and avatars                               |

- Built on `expo-image` with `cachePolicy="memory-disk"` and `recyclingKey` for lists (#43).
- `Avatar` stays as a thin wrapper that builds the DiceBear URL (#24) and renders `ArtworkImage` with `shape="circle"`.
- The component reports the loaded ratio upward (`onRatio`) so masonry can keep it per item (#43).

## Linked Issues

- **Refactors (replaced or aligned by this issue):** #19 Art View: Top Bar, Image & Save
- **Used by:** #12 Home View: Artist of the Day; #17 Search Mode; #19 Art View: Top Bar, Image & Save; #21 Saved View: Masonry & Count; #24 Profile View
- **Related:** #14 Saving Artworks from the Feed; #43 Performance Pass; #42 Edge Cases: Offline, Slow & Odd Data
- **Other B10 issues:** #52 ArtworkCollection; #53 ListRow; #60 Small Building Blocks
- **Closed by:** PR (add `Closes #n` when it opens)

## Links & Research

**Built on (earlier issues):** #19, #12, #14 (double tap), #21, #17, #24, #33 (Commons thumbnails), #43
**Project docs:** Documentation §6.1, §6.8; UI spec (image placeholder and error)
**External docs:**
- [expo-image](https://docs.expo.dev/versions/latest/sdk/image/)
- [React Native Gesture Handler: Tap gesture](https://docs.swmansion.com/react-native-gesture-handler/docs/gestures/tap-gesture)

---

## Acceptance Criteria

- [ ] Every image in the app renders through `ArtworkImage`
- [ ] The space is reserved before loading (no layout jump) in feed, masonry and Art View
- [ ] Failure shows the placeholder, and the retry mode works (button, tap, none)
- [ ] `circle` is used for portraits and avatars; the double-tap burst only where enabled
- [ ] `pnpm check` passes

---

## B10-06: ArtworkCollection (Feed & Masonry)

`batch:B10` `type:component` `size:L`

## Description

The grid or feed of artworks that appears on Home (all three modes), Home search results and Saved. A screen passes artworks and a layout; the component owns the cards, the masonry tiles and their loading, empty and error versions.

**Created by:** #12 (`ArtworkFeedCard`), #13 (feed skeleton, empty and error), #21 (`MasonryPin`), #23 (`MasonryPinSkeleton`, empty and error), #17 (results).
**Name change:** `ArtworkFeedCard` becomes `ArtworkCard`; `MasonryPin` becomes `ArtworkPin`.

---

## Implementation Notes

| Prop                    | Type                                                 | Notes                                                      |
| ----------------------- | ---------------------------------------------------- | ---------------------------------------------------------- |
| `layout`                | `"feed" \| "masonry"`                                | Feed: one column of `ArtworkCard`; masonry: two columns of `ArtworkPin` |
| `state`                 | `"content" \| "loading" \| "empty" \| "error"`       | Loading shows skeletons for the layout; empty and error use `Hero` `centered-icon` (#48) |
| `artworks`              | `ArtworkListItem[]`                                  |                                                            |
| `onPressArtwork`        | `(a) => void`                                        | Opens Art View with the seed (#20)                       |
| `onEndReached`, `isFetchingMore` | pagination                                   | Footer spinner while loading more (page size 20)           |
| `ListHeaderComponent`   | element                                              | Hero, search bar, sections; Home needs this for the collapse |
| `onScroll`              | scroll handler                                       | Passed through for the Home hero collapse                  |
| `emptyState`, `errorState` | props for the `Hero` icon layout                  | Different copy per screen                                  |

- `ArtworkCard` = `ArtworkImage` + title + "Artist · Year" + `HeartButton`. `ArtworkPin` = `ArtworkImage` + title + artist.
- **Keep it presentational.** Fetching, saving and query keys stay in hooks and screens. The collection receives data and callbacks only, which keeps FlashList tuning (#43) in one place.
- **Risk:** Home needs scroll-linked header collapse and Saved needs masonry. If one component gets too many special cases, split the list shell and keep `ArtworkCard`, `ArtworkPin` and the skeletons as shared parts. Decide in the PR.

## Linked Issues

- **Refactors (replaced or aligned by this issue):** #12 Home View: Artist of the Day; #13 Home Loading, Error & Empty States; #21 Saved View: Masonry & Count; #23 Saved Loading, Empty & Error States
- **Used by:** #12 Home View: Artist of the Day; #17 Search Mode; #21 Saved View: Masonry & Count; #22 Saved Search & Movement Filter
- **Related:** #14 Saving Artworks from the Feed; #15 Search Bar & Hero Collapse; #20 Art View: Details, Loading & Errors; #43 Performance Pass
- **Other B10 issues:** #48 Hero; #51 ArtworkImage; #56 Section
- **Closed by:** PR (add `Closes #n` when it opens)

## Links & Research

**Built on (earlier issues):** #12, #13, #14, #15, #17, #21, #23, #20 (seeding), #43
**Project docs:** Documentation §6.1, §6.8; UI spec (feed card, masonry pin and skeletons)
**External docs:**
- [FlashList v2](https://shopify.github.io/flash-list/docs/): feed and masonry
- [FlashList: Masonry layout](https://shopify.github.io/flash-list/docs/guides/masonry)
- [TanStack Query: Infinite queries](https://tanstack.com/query/latest/docs/framework/react/guides/infinite-queries)

---

## Acceptance Criteria

- [ ] Home (feed and results) and Saved render through `ArtworkCollection`
- [ ] Loading, empty and error states look as before in both layouts
- [ ] Home collapse still works through `onScroll` and `ListHeaderComponent`
- [ ] Pagination footer shows while fetching more
- [ ] The component contains no fetching or saving code
- [ ] `pnpm check` passes

---

## B10-07: ListRow

`batch:B10` `type:component` `size:M`

## Description

One row component for the three kinds of row: artist result, movement and setting.

**Created by:** #17 (`ArtistResultRow`), #16 (movement rows in the sheet), #24 (`SettingsRow`).
**Name change:** `ArtistResultRow` and `SettingsRow` become `ListRow`.

---

## Implementation Notes

| Use           | `left`         | Text                                      | `right`                   |
| ------------- | -------------- | ----------------------------------------- | ------------------------- |
| Artist result | portrait (`ArtworkImage`, circle) | name + "1853–1890 · Painter" | none                      |
| Movement      | none           | name                                      | dates or count + check    |
| Setting       | icon           | label (red when `destructive`)            | chevron                   |

Props: `left?`, `title`, `subtitle?`, `right?` (node or `{ text, check }`), `destructive?`, `onPress`, `selected?`.

- Row height and tap target come from the UI spec; the whole row is pressable with a pressed state (`bg-default-pressed`).
- Artist lifespan and occupations come from `formatLifespan` and the occupations array (Doc §6.10); the row only receives finished strings.

## Linked Issues

- **Refactors (replaced or aligned by this issue):** #17 Search Mode; #24 Profile View
- **Used by:** #16 Movement Mode & Movements Sheet; #17 Search Mode; #24 Profile View; #26 Delete Account Sheet
- **Other B10 issues:** #50 MovementsSheet; #51 ArtworkImage
- **Closed by:** PR (add `Closes #n` when it opens)

## Links & Research

**Built on (earlier issues):** #16, #17, #24, #26 (destructive row), #50, #51
**Project docs:** Documentation §6.10; UI spec (rows)
**External docs:** [React Native: Pressable](https://reactnative.dev/docs/pressable)

---

## Acceptance Criteria

- [ ] Search artist results, the movements sheet and the Profile settings use `ListRow`
- [ ] The three uses match the table above
- [ ] The destructive row is red; selected rows show the check
- [ ] `ArtistResultRow` and `SettingsRow` no longer exist; `pnpm check` passes

---

## B10-08: ArtworkInfo

`batch:B10` `type:component` `size:S`

## Description

The Art View block below the image: Save / Saved button, then title, artist and year, then the `DetailRow`s, or their loading version, or an `EmptyState` on error.

**Created by:** #19 (save button, title block), #20 (`DetailRow`, `DetailRowSkeleton`, error).

---

## Implementation Notes

- Props: `artwork` (seed or detail), `isSaved`, `onToggleSave`, `detailState` (`"loading" | "content" | "error"`), `details`, `onRetry`.
- Title block shows immediately from the seed (#20); only the detail rows wait for the query.
- The save button is the secondary `Button` with the Saved state of #19.

## Linked Issues

- **Refactors (replaced or aligned by this issue):** #19 Art View: Top Bar, Image & Save; #20 Art View: Details, Loading & Errors
- **Used by:** #19 Art View: Top Bar, Image & Save; #20 Art View: Details, Loading & Errors
- **Related:** #14 Saving Artworks from the Feed; #42 Edge Cases: Offline, Slow & Odd Data
- **Other B10 issues:** #58 TopBar; #60 Small Building Blocks
- **Closed by:** PR (add `Closes #n` when it opens)

## Links & Research

**Built on (earlier issues):** #19, #20, #14 (saving), #48, #60
**Project docs:** Documentation §6.4; UI spec (Art View)
**External docs:** none beyond the earlier issues

---

## Acceptance Criteria

- [ ] Art View is `TopBar` + `ArtworkImage` + `ArtworkInfo`, with no other layout code
- [ ] Loading shows the detail skeleton; error shows the retry state; "Artwork not found" is unchanged
- [ ] `pnpm check` passes

---

## B10-09: BottomSheet

`batch:B10` `type:component` `size:S`

## Description

The base sheet: drag handle, title row with an optional right-hand action (for example "Clear"), and a backdrop. It holds `MovementsSheet` and the two account forms.

**Created by:** #16 (movement sheet), #25 (`AppSheet` extracted).
**Name change:** `AppSheet` becomes `BottomSheet`.

---

## Implementation Notes

- Props: `visible`, `onClose`, `title`, `action?` (`{ label, onPress }`), `children`, `snap?`.
- The sheet closes by dragging, tapping the backdrop and the Android back button. Keyboard avoidance for the form sheets stays inside this component.
- It does not know what it contains.

## Linked Issues

- **Refactors (replaced or aligned by this issue):** #25 Change Password Sheet
- **Used by:** #16 Movement Mode & Movements Sheet; #25 Change Password Sheet; #26 Delete Account Sheet
- **Other B10 issues:** #47 Form (Auth & Sheet Forms); #50 MovementsSheet
- **Closed by:** PR (add `Closes #n` when it opens)

## Links & Research

**Built on (earlier issues):** #16, #25, #26, #47, #50
**Project docs:** UI spec (sheet)
**External docs:** the library used by `AppSheet` (see #25) and [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)

---

## Acceptance Criteria

- [ ] `MovementsSheet`, Change password and Delete account all use `BottomSheet`
- [ ] Drag, backdrop tap and Android back close it
- [ ] The keyboard never covers the focused field
- [ ] `pnpm check` passes

---

## B10-10: Section

`batch:B10` `type:component` `size:S`

## Description

A section title such as "Artists" or "Artworks" above content, used in Home search results.

**Created by:** #17 (inline in the results list).

## Implementation Notes

- Props: `title`, `children?`, optional `action?`. The title style is a `typo-*` class from the UI spec. Spacing above and below matches the design.
- Rendering as a list header item (FlashList sticky or plain) is the caller's choice.

## Linked Issues

- **Refactors (replaced or aligned by this issue):** #17 Search Mode
- **Used by:** #17 Search Mode
- **Other B10 issues:** #52 ArtworkCollection; #53 ListRow
- **Closed by:** PR (add `Closes #n` when it opens)

## Links & Research

**Built on (earlier issues):** #17, #52, #53
**Project docs:** UI spec (search results)
**External docs:** none

## Acceptance Criteria

- [ ] Search results use `Section` for "Artists" and "Artworks"; no inline title markup remains
- [ ] `pnpm check` passes

---

## B10-11: BottomTabBar

`batch:B10` `type:component` `size:S`

## Description

The tab bar: Home, Saved and the Profile avatar. The route files and a first tab bar exist from #7; this issue makes it a proper component, and the separate navigation / tab bar design / icons work from the planning list can build on it.

**Created by:** #7.

## Implementation Notes

- Custom `tabBar` for Expo Router tabs. Home and Saved show a lucide icon, active and inactive colours from tokens; Profile shows the user's `Avatar` (`ArtworkImage`, circle) from `useProfile()`.
- Labels, sizes and the active indicator follow the UI spec. Touch targets are at least 44 dp (#44).

## Linked Issues

- **Refactors (replaced or aligned by this issue):** #7 Route Shells & Tab Bar
- **Used by:** #7 Route Shells & Tab Bar
- **Related:** #18 Home Mode Transitions & Back Rules; #11 Auth Navigation & Back Rules; #24 Profile View; #44 Accessibility Pass
- **Other B10 issues:** #51 ArtworkImage
- **Closed by:** PR (add `Closes #n` when it opens)

## Links & Research

**Built on (earlier issues):** #7, #24, #51, #44
**Project docs:** Documentation §3 (navigation); UI spec (tab bar); Theming guide
**External docs:**
- [Expo Router: Tabs](https://docs.expo.dev/router/advanced/tabs/)
- [lucide-react-native](https://lucide.dev/guide/packages/lucide-react-native)

## Acceptance Criteria

- [ ] Tab bar matches the UI spec; active state is clear
- [ ] Profile tab shows the avatar and updates when it changes
- [ ] Back rules from #18, B4 and #11 are unchanged
- [ ] `pnpm check` passes

---

## B10-12: TopBar

`batch:B10` `type:component` `size:S`

## Description

The top bar with a back arrow and optionally the logo. Art View uses it with the logo; Register's back arrow can use it without.

**Created by:** #19 (`ArtViewTopBar`), #9 (`BackButton`).
**Name change:** `ArtViewTopBar` becomes `TopBar`; `BackButton` stays as its building block.

## Implementation Notes

- Props: `onBack`, `showLogo?`, `right?` (slot, unused for now).
- Back uses the rules of #11 and #19 (go back, or fall back to the tab root if there is no history).

## Linked Issues

- **Refactors (replaced or aligned by this issue):** #19 Art View: Top Bar, Image & Save; #9 Register View
- **Used by:** #9 Register View; #19 Art View: Top Bar, Image & Save
- **Related:** #11 Auth Navigation & Back Rules
- **Other B10 issues:** #54 ArtworkInfo; #60 Small Building Blocks
- **Closed by:** PR (add `Closes #n` when it opens)

## Links & Research

**Built on (earlier issues):** #9, #11, #19
**Project docs:** UI spec (top bar); Documentation §3
**External docs:** [Expo Router: Navigating](https://docs.expo.dev/router/basics/navigation/)

## Acceptance Criteria

- [ ] Art View and Register use `TopBar`
- [ ] Back works with and without navigation history
- [ ] `pnpm check` passes

---

## B10-13: Toast

`batch:B10` `type:component` `size:S`

## Description

The small confirmation message ("Saved"). Keep one implementation with a single `showToast()` entry point.

**Created by:** #14.

## Implementation Notes

- Props or call: `showToast({ message, duration? })`. One toast at a time; a new one replaces the current. Positioned above the tab bar.
- Announced to screen readers (live region, #44). Does not block touches.

## Linked Issues

- **Refactors (replaced or aligned by this issue):** #14 Saving Artworks from the Feed
- **Used by:** #14 Saving Artworks from the Feed; #22 Saved Search & Movement Filter
- **Related:** #44 Accessibility Pass
- **Closed by:** PR (add `Closes #n` when it opens)

## Links & Research

**Built on (earlier issues):** #14, #44
**Project docs:** UI spec (toast)
**External docs:** [Reanimated: layout animations](https://docs.swmansion.com/react-native-reanimated/docs/layout-animations/entering-exiting-animations/)

## Acceptance Criteria

- [ ] All toasts come from `showToast()`; there is no second toast implementation
- [ ] A new toast replaces the current one; it does not block taps
- [ ] `pnpm check` passes

---

## B10-14: App Container (Root Frame)

`batch:B10` `type:component` `size:M`

## Description

The frame that holds the whole app on an Android phone: system bars, safe areas, keyboard, the background behind everything, and the layers that sit above the screens (toast, sheets). Today these decisions are spread over the root layout (#6), the tab bar (#7), `ScreenContainer` (#8) and the toast (#14). This issue makes them one deliberate frame, so every screen sits correctly without fixing it screen by screen.

**Created by:** #6 (root layout and providers), #7 (tab bar and its inset), #8 (`ScreenContainer`), #14 (toast).
**Used by:** every screen.

---

## Implementation Notes

- **Provider order** stays as in #6 (`GestureHandlerRootView` → `HeroUINativeProvider` → `PersistQueryClientProvider` → `AuthProvider`). Add `SafeAreaProvider` at the top if it is not already provided by Expo Router, and keep one place (`src/app/_layout.tsx` plus a small `AppFrame` component in `src/shared/components/`) that composes them.
- **Background.** The root view uses the `background` token, and the same colour is set natively (`backgroundColor` in `app.json` and `expo-system-ui`) so there is no white flash between the splash, a screen change or the keyboard opening. It matches the splash colour from #45.
- **System bars.** Edge-to-edge on Android: content draws behind the status bar and the navigation bar. Set the status bar icon style with `expo-status-bar` to suit the background (dark icons on the light background; follow the UI spec). The navigation bar is transparent or the background colour, with the right icon contrast. Check on a phone with gesture navigation and one with three buttons.
- **Who owns the insets** (write the rule in the PR and follow it everywhere):
  - Top inset: `ScreenContainer` (#8), or the pinned `SearchBar` strip where it sticks to the top (#15)
  - Bottom inset on tab screens: the tab bar (56 + inset, #7). Screen content gets bottom padding equal to the tab bar height, so the last item is never hidden behind it
  - Bottom inset on screens without a tab bar (Art View, Login, Register): `ScreenContainer`
  - No screen adds an inset on top of one of these
- **Keyboard.** Set `android.softwareKeyboardLayoutMode` in `app.json` (`resize` or `pan`, whichever keeps the focused field visible in Login, Register and the two sheets) and check each form. If it cannot be solved with the setting alone, decide in the PR whether `react-native-keyboard-controller` is worth adding (it is included in Expo Go).
- **Overlay layer.** Toast and sheets render **above** the tab bar and all screens, from one place (the frame), not from inside a screen. The toast sits above the tab bar. Use the portal or host that HeroUI Native provides if it already covers this; otherwise one `OverlayHost` in the frame.
- **Orientation and scaling.** Portrait only (`orientation: "portrait"` in `app.json`). Font scaling stays on (B9-04); layouts are checked at the largest size.
- **Errors.** Export an `ErrorBoundary` from the root layout (Expo Router supports it) with a plain screen: message and a "Try again" button, using the `Hero` icon layout from B10-02. It is the last resort for a render crash; query and network errors keep their own states.
- **Splash.** Behavior stays as in #6 (held until fonts and auth are ready). This issue does not change it.
- Large screens (tablets, foldables): not supported in v1. Content is not stretched or centered specially; note this in "Known limitations" at the end of the project (B9-06).

## Links & Research

**Built on (earlier issues):** #6 (providers, splash), #7 (tab bar), #8 (`ScreenContainer`), #14 (toast), #15 (pinned search strip), #45 (icon and splash colours), #44 (accessibility and font scale)
**Project docs:** Documentation §2.3, §3 (navigation), §6.8; UI spec (screen frame, status bar, tab bar); Theming guide (background token); Setup history (current `app.json`)
**External docs:**
- [Expo: System bars](https://docs.expo.dev/develop/user-interface/system-bars/): status bar, navigation bar, edge-to-edge
- [`expo-status-bar`](https://docs.expo.dev/versions/latest/sdk/status-bar/)
- [`expo-system-ui`](https://docs.expo.dev/versions/latest/sdk/system-ui/): native background colour
- [react-native-safe-area-context](https://appandflow.github.io/react-native-safe-area-context/): `SafeAreaProvider`, insets
- [Expo: Safe areas](https://docs.expo.dev/develop/user-interface/safe-areas/)
- [Expo: Keyboard handling](https://docs.expo.dev/guides/keyboard-handling/) and [`android.softwareKeyboardLayoutMode`](https://docs.expo.dev/versions/latest/config/app/#softwarekeyboardlayoutmode)
- [Expo Router: Error handling](https://docs.expo.dev/router/error-handling/): `ErrorBoundary`
- [HeroUI Native docs](https://heroui.com/docs/native): provider and portal

---

## Acceptance Criteria

- [ ] One place (root layout plus `AppFrame`) composes providers, background, status bar and the overlay layer
- [ ] No white flash between splash, screen changes and keyboard opening
- [ ] Status bar and navigation bar icons are readable on every screen, with gesture navigation and with three buttons
- [ ] The inset rule above is written in the PR; no screen has double padding or content hidden behind the tab bar or system bars
- [ ] Focused fields are visible with the keyboard open in Login, Register and both sheets
- [ ] Toast and sheets appear above the tab bar
- [ ] The app is portrait only; a render crash shows the error boundary screen with "Try again"
- [ ] `pnpm check` passes

---

## B10-15: Navigation Shell

`batch:B10` `type:component` `size:M`

## Description

The route structure, transitions and back behavior of the whole app, written down and verified as one thing. #7 created the routes and tabs, #11 and #18 added back rules for auth and Home, and #19 added Art View. This issue checks that they work together, fills the gaps (not-found route, screen transitions, deep links, restoring the tab on return) and fixes anything that is inconsistent.

**Created by:** #6 (protected routes), #7 (route shells and tab bar), #9 (`BackButton`), #11 (auth back rules), #18 (Home back rules), #19 (Art View route).
**Used by:** every screen.

---

## Implementation Notes

**Route tree** (confirm it matches the files; fix any difference):

```
src/app/
  _layout.tsx            Root: providers, Stack.Protected (auth / app)
  +not-found.tsx         Unknown route
  (auth)/_layout.tsx     Stack, no headers
    login.tsx
    register.tsx
  (app)/_layout.tsx      Stack, no headers
    (tabs)/_layout.tsx   Tabs with the custom tab bar (B10-11), backBehavior="initialRoute"
      index.tsx          Home
      saved.tsx
      profile.tsx
    artwork/[id].tsx     Art View, above the tabs (tab bar hidden)
```

- **Typed routes.** All navigation uses typed `href` or `router` calls, with no hard-coded strings that bypass types. Art View is reached with `/artwork/[id]` and the seed (B4-02).
- **Transitions.** One consistent rule, set in the stack layouts: slide from the right for pushes (Login → Register, any screen → Art View), and a plain fade between the auth stack and the app after login and logout. Tab changes do not animate. Keep durations short; no custom transition per screen.
- **Tab state.** Switching tabs keeps each tab's state (scroll position, Home mode, Saved search and filter). Opening Art View and coming back returns to the same scroll position (#18). Logging out resets everything (#39).
- **Art View from anywhere.** Home feed, Home search results, Saved and any other card open the same route. Back always returns to where the user came from. Opening an artwork from Art View itself is not offered in v1; if a path appears, replace instead of stacking.
- **Back button.** One table in the PR with the real behavior of every screen, covering the cases of #11, #7 and #18 together: Login, Register, Home (all modes), Saved, Profile, Art View, an open sheet (back closes the sheet first), an open keyboard (first back closes it).
- **Not found.** `+not-found` shows the `Hero` icon layout with a "Go home" button (goes to the Home tab if signed in, Login otherwise). The same handling applies to an unknown artwork id (#20).
- **Deep links.** The `monetaur://` scheme is set in `app.json` (matches #45). Only the artwork route is supported as a deep link in v1: `monetaur://artwork/Q…`. When signed out it goes to Login first and then to the artwork if it is simple to keep; otherwise ignore and note it in the PR.
- **Header.** No native headers anywhere; screens draw their own (`Hero`, `TopBar`).
- **Screen options** such as `animation`, `gestureEnabled` (swipe-back on Art View and Register, disabled on the tabs) are set in the layout files, not inside screens.

## Links & Research

**Built on (earlier issues):** #6, #7, #11 and #18 (back rules), #19 (Art View route), #20 (artwork not found), #39 (log out reset), B10-11 (tab bar), B10-12 (`TopBar`), B10-14 (frame)
**Project docs:** Documentation §3.1 to §3.6 (navigation, routes, back behavior), §7.3; UI spec (transitions, tab bar, top bar)
**External docs:**
- [Expo Router: Introduction](https://docs.expo.dev/router/introduction/) and [Layout routes](https://docs.expo.dev/router/basics/layout/)
- [Expo Router: Stack](https://docs.expo.dev/router/advanced/stack/): `animation`, `gestureEnabled`
- [Expo Router: Tabs](https://docs.expo.dev/router/advanced/tabs/): `backBehavior`
- [Expo Router: Protected routes](https://docs.expo.dev/router/advanced/protected/)
- [Expo Router: Typed routes](https://docs.expo.dev/router/reference/typed-routes/)
- [Expo Router: Not found](https://docs.expo.dev/router/error-handling/#unmatched-routes)
- [Expo Router: Linking / deep links](https://docs.expo.dev/router/reference/linking/)
- [React Native: `BackHandler`](https://reactnative.dev/docs/backhandler)

---

## Acceptance Criteria

- [ ] The route tree matches the structure above; every `href` is typed
- [ ] Transitions follow the one rule (push slide, auth/app fade, tabs instant) with no per-screen exceptions
- [ ] Tab state survives tab switches and a visit to Art View; logout resets it
- [ ] The back-behavior table is in the PR and every row works on a physical device
- [ ] An unknown route and an unknown artwork id show the not-found state with a working "Go home"
- [ ] `monetaur://artwork/<QID>` opens Art View when signed in
- [ ] No native header is visible on any screen
- [ ] `pnpm check` passes
