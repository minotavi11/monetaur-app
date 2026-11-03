# Learning Log

What I've learned building Monetaur, how sure I am of each concept, and what's coming next. Updated at the end of every issue.

## How to read it

**Confidence**: how sure I am that I could write it again on my own, without help.

| Mark | Meaning                                                   |
| ---- | --------------------------------------------------------- |
| ✅   | 100%: I can write and explain it cold                     |
| 🟢   | 75%: I get it, small slips happen                         |
| 🟡   | 50%: explained, used with help, not yet written alone     |
| 🔴   | 0%: Claude wrote it, or I said I didn't get it            |
| ❔   | not rated yet (I rate it myself)                          |

**Evidence**: why the mark is what it is: who wrote it, what went wrong, what I said in chat.

**Rules**

- Anything Claude wrote for me starts at 🔴, even if it looks clear. The next issue that needs it, I write it.
- If I say "I don't get it" or ask for the code, it drops to 🔴 or 🟡.
- A mark goes up only after I write the concept again without help, in a later issue.
- "Expected concepts" per issue are a forecast. They grow while working on the issue.

---

## Identified issues (repeated across issues)

Patterns that keep coming back. Claude flags these **before** they happen.

| #   | Pattern                                                                                                                                  | Seen in                                                                                                                                                                     | Habit to build                                                                         |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| I-1 | **One value vs an array.** Typing a single choice as `("a" \| "b")[]`.                                                                   | Logo `size`, Button `variant` (B2-01); `artwork.filter(...)` on a single artwork object (B3-01); EmptyState `action` as `string \| { onPress }` (B3-02); `artwork.artistId.find(...)` on one id (B3-03)                                                                                                                                       | Ask: "does this prop hold one thing or a list?" Only `edges` is a list.               |
| I-2 | **Where does a value come from?** Inventing it, computing it, or taking it as a prop when it should be the other way.                     | `errorMessage` as a FormField prop; `field.state.isInvalid` (doesn't exist) twice; `isDisabled` computed from errors; `isDisabled` put into `secureTextEntry` (B2-01); `onPress?: boolean` (B2-02); invented a register `invalid-credential` row, hardcoded messages instead of `result.message` (B2-03); invented `{ imageUrl: string }` instead of `ArtworkListItem`, `failedToLoad` as a prop when only the `Image` knows (B3-01); reused auth's `SESSION_KEY` for saved artworks (B3-03)        | Before writing a value, say its source: **prop from the screen**, **computed here**, or **library state**. |
| I-3 | **Wrong place in the tree / file.** Right code, wrong spot.                                                                              | Spinner inside the Label (twice); `onSubmitEditing` on the wrong field; ternary outside its key in `style`; FormField code in FormError's file; hook in `shared/hooks` (B2-01); `own` / `base` outside `makeWorks` so `artistId` didn't exist; TODO at the top of the file instead of inside the function (B1-04); `await mockDelay()` at file top level, fonts + splash inside `AppProviders`, deleted the wrong lines in `signOut` (B1-06); BackButton classes on the icon, listener left on `password`, one ref on two fields, TODO at the file top again (B2-02); relative `../home-mode` broke after the folder move, error branch replaced the whole card, `Pressable` only around the loaded image (B3-01); retry button in the footer's last `return` (B3-02); step 2 inside the `in` block, twice (B3-03) | Read the JSX top-down and say what is **inside** what before saving.                  |
| I-4 | **Classes and tokens that don't exist.** Missing prefix, gluestack names, hardcoded colors.                                              | `default` without `bg-`; `text-error-700`, `text-destructive`, `text-default-foreground`; `"white"` / `"black"` for the spinner (B2-01)                                       | Only tokens from `theme.css`, always with `bg-` / `text-` / `border-`.                |
| I-5 | **Guessing API names instead of checking.**                                                                                              | `field.state.isInvalid`, Spinner `fill`, typo `isDIsabled` (B2-01); `{lenght.count}`, `colors` copied from the example, `throw` inside a ternary, a function call as an object key (B1-04); `ApplyAuthError`, a second selector as `useSelector`'s 3rd arg (B2-03); `color="muted"` on a Lucide icon (B3-01); Zod's `array` auto-imported as a list, `CURATED_MOVEMENT_IDS(id)`, `artwork.movement` (B3-03) | Hover the type in the editor, or check the docs, before using a prop.                 |
| I-6 | **Computed, then thrown away.** A value is built but never returned or stored.                                                           | `makeWorks(...)` called without saving the result, then called twice; `mockFail` Promise that never settles; `Array.from` without `return` (B1-04); `shouldDehydrateQuery` returned only on the `true` path (B1-06); Skeleton `variant` and `className` unused, duplicate `spinnerColor`, `mockPage` result not returned (B3-02); `getArtistById(...)` result not stored (B3-03) | After each line that computes something, ask: **who uses this?** If nobody, return or store it. |
| I-7 | **Signature doesn't match its contract.** Function takes different arguments than the ticket / type says.                               | `signUp(username, email, password)` instead of `signUp({ ... })`, in `api.ts` and again in the provider (B1-06); `signUp(email, password, username)` in `useRegisterForm` (B2-02); `mockPage(artistId.artistId, page.page)` for a one-object helper (B3-02); `typeof getMovementById` as a param, `removeSaved(artwork: SavedArtwork)` for `unsave(id)` (B3-03) | Before writing a function, read its type or ticket line and copy the parameter shape exactly. |
| I-8 | **Paraphrasing copy instead of copying it.** UI text written from memory or carried over from a similar screen.                         | "Email is already in use.", "Sign in", Login placeholders on Register, `3-20 … - and .` with a hyphen instead of `_` (B2-02); "Password is incorrect." for change password, `NETWORK` where the context has its own copy (B2-03); `TODO:Search bar here (B3-05, B3-06)` instead of the ticket's `TODO: SearchBar (B3-04)` (B3-01); "Error" / "Retry", "Check again later.", "Could not load more", skeleton width 196 for 236 (B3-02) | Copy-paste every label, placeholder, helper and error from the ticket / docs. Never retype them. |
| I-9 | **Names that lie.** A variable or parameter named after something it doesn't hold.                                                     | `artist` holding an artist id, `removeSaved(artwork)` taking an id, `remove` / `convert` (verbs) for a Map and an array (B3-03) | Name values after **what they hold** (`artistId`, `id`, `list`); verbs are for functions. |

---

# Past

## B1 · Foundations (B1-01 to B1-07)

Expected concepts: Expo Router file routing and layouts, protected routes, React context, `useState` / `useEffect`, Zod schemas, mock data layer, async/await, TanStack Query setup, theme tokens.

> B1 was done before this log existed, so I rate these myself. Several of them came back in B2-01; those are marked. B1-04 and B1-06 were done with Claude, so their rows are rated from those chats (details in the tables below).

| Concept                                                   | Confidence | Where                                                                                                                                                                     | Came back in                                                        |
| --------------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Expo Router: files are screens, `_layout` is a navigator  | ✅         | [src/app/](../src/app/)                                                                                                                                                   |                                                                     |
| Route groups `(auth)` / `(app)` / `(tabs)`                | ✅         | [src/app/\_layout.tsx](../src/app/_layout.tsx)                                                                                                                            |                                                                     |
| Protected routes (`Stack.Protected guard`)                | 🟡         | [src/app/\_layout.tsx:48-56](../src/app/_layout.tsx#L48-L56)                                                                                                              | Login → tabs switch with no manual navigation (B2-01)               |
| Tabs with `tabBarIcon` render functions                   | ✅         | [(tabs)/\_layout.tsx](../src/app/%28app%29/%28tabs%29/_layout.tsx)                                                                                                       | Same idea as `form.Field`'s `{(field) => ...}` (B2-01)              |
| React context + provider + guard hook                     | 🟡         | [use-auth.ts](../src/shared/hooks/use-auth.ts), [auth-provider.tsx](../src/features/auth/auth-provider.tsx)                                                             | `useAuth()` inside `useLoginForm` (B2-01)                           |
| `useState`                                                | 🔴         | [auth-provider.tsx:6-9](../src/features/auth/auth-provider.tsx#L6-L9)                                                                                                    | Eye toggle in FormField (B2-01, 🔴 there)                           |
| `useEffect`                                               | 🔴         | [src/app/\_layout.tsx:39-45](../src/app/_layout.tsx#L39-L45)                                                                                                              |                                                                     |
| Providers nested in one place                             | 🟢         | [app-providers.tsx](../src/providers/app-providers.tsx)                                                                                                                   |                                                                     |
| Fonts + splash screen                                     | 🔴         | [src/app/\_layout.tsx:29-47](../src/app/_layout.tsx#L29-L47)                                                                                                              | `font-logo` in the Logo (B2-01)                                     |
| Zod schemas, `z.infer`, `.extend`, custom error messages  | ✅         | [primitives.ts](../src/shared/schemas/primitives.ts), [artwork.ts](../src/shared/schemas/artwork.ts), [auth.ts](../src/shared/schemas/auth.ts)                          | `LoginSchema` messages shown by FormField (B2-01)                   |
| `.refine` for cross-field rules                           | 🟡         | [auth.ts:11-21](../src/shared/schemas/auth.ts#L11-L21)                                                                                                                    | `when` added so it runs with other fields invalid (B2-02)           |
| `as const` + `(typeof X)[number]`                         | 🔴         | [mocks/config.ts:1-7](../src/shared/mocks/config.ts#L1-L7)                                                                                                                | Button `variants` (B2-01)                                           |
| async / await, `Promise`, `setTimeout`                    | 🟡         | [mocks/config.ts:9-19](../src/shared/mocks/config.ts#L9-L19)                                                                                                              | `onSubmit: async` (B2-01)                                           |
| Throwing errors with a `code`                             | 🟢         | [features/auth/api.ts:18-27](../src/features/auth/api.ts#L18-L27)                                                                                                         | Caught in `useLoginForm` (B2-01)                                    |
| AsyncStorage (saved session)                              | 🟢         | [features/auth/api.ts](../src/features/auth/api.ts)                                                                                                                       |                                                                     |
| TanStack Query client + persister                         | 🟡         | [query-client.ts](../src/shared/services/query-client.ts)                                                                                                                 | Coming in B3-01                                                     |
| Pure utils with early returns                             | 🔴         | [format.ts](../src/shared/utils/format.ts), [image-url.ts](../src/shared/utils/image-url.ts)                                                                              | Same as FormError's `return null` (B2-01)                           |
| Regex, `Set`, string normalizing                          | 🔴         | [search-tokens.ts](../src/shared/utils/search-tokens.ts), [wikidata-parsers.ts](../src/shared/schemas/wikidata-parsers.ts)                                               | Coming in B5-02 (saved search)                                      |
| Theme tokens + `@utility typo-*`                          | ✅         | [theme.css](../src/theme.css)                                                                                                                                             | Every component in B2-01 (see I-4)                                  |
| `useThemeColor` (single and array form)                   | ✅         | [app-tabs.tsx:8-12](../src/shared/components/layout/app-tabs/app-tabs.tsx#L8-L12)                                                                                       | Button spinner, FormField eye (B2-01)                               |
| `useSafeAreaInsets`                                       | 🟢         | [app-tabs.tsx:13](../src/shared/components/layout/app-tabs/app-tabs.tsx#L13)                                                                                             | ScreenContainer (B2-01)                                             |
| Spreading props `{...props}`                              | ✅         | [app-tabs.tsx:30-35](../src/shared/components/layout/app-tabs/app-tabs.tsx#L30-L35)                                                                                     | `{...rest}` in Button and FormField (B2-01)                         |
| Barrel exports + `@/` path alias                          | ✅         | [components/index.ts](../src/shared/components/index.ts)                                                                                                                  | Every import in B2-01                                               |

### B1-04 · Mock Data Layer & Utilities

| Concept                                                   | Confidence | Evidence                                                                                                         | Where                                                                                                                                                          |
| --------------------------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Env var with an allowed list + default (`MOCK_MODE`)      | 🔴         | "Confused about the mock mode part", asked for the solution                                                      | [mocks/config.ts:1-7](../src/shared/mocks/config.ts#L1-L7)                                                                                                     |
| Promise + `setTimeout` delay (`mockDelay`)                | 🟢         | Wrote it; first took `ms` as an argument and had a top-level `await`                                             | [mocks/config.ts:9-15](../src/shared/mocks/config.ts#L9-L15)                                                                                                   |
| A Promise must settle (resolve or reject)                 | 🟡         | `mockFail` Promise never resolved in `ok` mode (I-6); explained only                                             | [mocks/config.ts:17-19](../src/shared/mocks/config.ts#L17-L19)                                                                                                 |
| `throw` is a statement, not a value                       | 🟡         | Put `throw` inside a ternary (I-5); fixed with the `if` version                                                  | [mocks/config.ts:17-19](../src/shared/mocks/config.ts#L17-L19)                                                                                                 |
| Mock vs fixture (behavior vs data)                        | 🟢         | Asked "so it's `wait` as an array with the mocks?"; got the waiter/food analogy                                  | [mocks/](../src/shared/mocks/)                                                                                                                                 |
| Fixtures in wire format → `parseRows`                     | 🟡         | Wrote the first rows and the parse line; Claude filled the rest; typed `DETAIL_ROWS` as `Binding[]`              | [artworks.ts:97](../src/shared/mocks/fixtures/artworks.ts#L97), [details.ts:2](../src/shared/mocks/fixtures/details.ts#L2)                                    |
| `Record<string, …>` for a keyed lookup                    | 🟡         | Shape of one row was wrong (`Binding` vs `Record<string, Binding>`); fixed after explanation                     | [details.ts:2](../src/shared/mocks/fixtures/details.ts#L2)                                                                                                     |
| `.filter()` (like `WHERE`)                                | 🟡         | Asked "how exactly would filtering work?"; wrote it from the example                                             | [artworks.ts:105](../src/shared/mocks/fixtures/artworks.ts#L105)                                                                                               |
| Parameter scope (only inside the function)                | 🟡         | `own` / `base` placed outside `makeWorks` (I-3); fixed after explanation                                         | [artworks.ts:101-106](../src/shared/mocks/fixtures/artworks.ts#L101-L106)                                                                                     |
| `Array.from({ length })` + `%` to cycle                   | 🔴         | `{lenght.count}`, `colors` from the example; asked "where?" and got the full line                                | [artworks.ts:107](../src/shared/mocks/fixtures/artworks.ts#L107)                                                                                               |
| Spread then override `{ ...x, id }`                       | 🟡         | Used from the example; same idea as `{ ...prev, x }` (🔴 owed from B2-01)                                        | [artworks.ts:111](../src/shared/mocks/fixtures/artworks.ts#L111)                                                                                               |
| Arrow `=> ({ })` vs block body `=> { return }`            | 🔴         | Tried a function call as an object key; Claude wrote the block version                                           | [artworks.ts:107-112](../src/shared/mocks/fixtures/artworks.ts#L107-L112)                                                                                     |
| `Map` as a lookup (`SOURCE_IDS`)                          | 🟡         | Wrote the export and the lookup from the steps                                                                   | [artworks.ts:99](../src/shared/mocks/fixtures/artworks.ts#L99), [api.ts:70](../src/features/artworks/api.ts#L70)                                              |
| `?? []` fallback (a `Record` key may be missing)          | 🟢         | Dropped it once, then fixed it alone before the check                                                            | [api.ts:70](../src/features/artworks/api.ts#L70)                                                                                                               |
| Pagination with `slice` + `hasMore`                       | 🟡         | Asked how page, page size and start fit together; wrote it after the table                                       | [api.ts:37-41](../src/features/artworks/api.ts#L37-L41)                                                                                                        |
| Mock API function (delay → fail → empty → data)           | 🟢         | Wrote `getArtistWorks` with help, then `getMovementWorks` alone; result thrown away once (I-6)                   | [api.ts:22-63](../src/features/artworks/api.ts#L22-L63)                                                                                                        |
| Detail pipeline (`parseRows` → `mergeDetailRows` → filter) | 🔴        | Asked Claude to finish `getArtwork` and `searchAll`                                                              | [api.ts:65-97](../src/features/artworks/api.ts#L65-L97)                                                                                                        |
| Literal union for allowed values (`ImageWidth`)           | 🔴         | Claude wrote it                                                                                                  | [image-url.ts:1](../src/shared/utils/image-url.ts#L1)                                                                                                          |
| Local-date math (`artistOfTheDay`)                        | 🔴         | Claude wrote it                                                                                                  | [artist-of-the-day.ts](../src/shared/utils/artist-of-the-day.ts)                                                                                               |

**Identified issues in this issue:** I-3, I-5, I-6 (new).

**Owed (🔴, I write these next time they come up):** the allowed-list env pattern, `Array.from` + `%`, arrow block body vs `({ })`, the detail pipeline in `getArtwork` / `searchAll`, `imageUrl`, `searchTokens`, the format helpers, `artistOfTheDay`.

### B1-06 · Root Layout & Mock Auth

| Concept                                                   | Confidence | Evidence                                                                                                         | Where                                                                                                                                                          |
| --------------------------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mock auth function (delay → error mode → lookup → throw)  | 🟢         | "I don't really know how to do this" → got `signIn`; wrote `signUp` from it; `await mockDelay()` at file top level once (I-3), typo `networkk` | [features/auth/api.ts:14-60](../src/features/auth/api.ts#L14-L60)                                                                                            |
| `.find()` (like `SELECT ... WHERE`)                        | 🟢         | Got it at once ("so I'm checking if the user is right"); wrote the email check alone                             | [features/auth/api.ts:22,49](../src/features/auth/api.ts#L49)                                                                                                  |
| Firebase-shaped errors `throw { code }`                   | 🟢         | Wrote all three from the example                                                                                 | [features/auth/api.ts:18-27](../src/features/auth/api.ts#L18-L27)                                                                                              |
| Destructure to drop a field `{ password: _, ...user }`     | 🟡         | Stuck on it; then dropped `username` and returned the password                                                   | [features/auth/api.ts:28,57](../src/features/auth/api.ts#L57)                                                                                                  |
| One object param vs separate args (`signUp({ ... })`)     | 🟡         | Wrote three args in `api.ts`, then again in the provider (I-7)                                                   | [features/auth/api.ts:33-41](../src/features/auth/api.ts#L33-L41), [auth-provider.tsx:22-26](../src/features/auth/auth-provider.tsx#L22-L26)                   |
| AsyncStorage `setItem` / `removeItem` / `getItem` + JSON  | 🟢         | Wrote `signUp`, `signOut`, `getSession` from one example; typo `getsSession`                                     | [features/auth/api.ts:29,58,65,68-73](../src/features/auth/api.ts#L68-L73)                                                                                     |
| Return type on an async function `: Promise<T>`           | 🟡         | Put the type after `return`; fixed after explanation                                                             | [features/auth/api.ts:68](../src/features/auth/api.ts#L68)                                                                                                     |
| Context box + types (`createContext`, value type)         | 🔴         | Claude wrote it                                                                                                  | [use-auth.ts:3-17](../src/shared/hooks/use-auth.ts#L3-L17)                                                                                                     |
| Guard hook (`useContext` + throw if outside provider)     | 🟢         | Wrote it alone, correct first try                                                                                | [use-auth.ts:19-23](../src/shared/hooks/use-auth.ts#L19-L23)                                                                                                   |
| Provider: state + startup effect                          | 🔴         | Claude wrote it                                                                                                  | [auth-provider.tsx:6-15](../src/features/auth/auth-provider.tsx#L6-L15)                                                                                        |
| Provider: wrapper functions that update state             | 🟡         | `signUp` from the model; `signOut` kept the useless `return u` and deleted the state lines (I-3)                 | [auth-provider.tsx:16-37](../src/features/auth/auth-provider.tsx#L16-L37)                                                                                      |
| `import * as authApi` (namespace import)                  | 🟡         | Used from the example                                                                                            | [auth-provider.tsx:3](../src/features/auth/auth-provider.tsx#L3)                                                                                               |
| QueryClient `gcTime` + AsyncStorage persister             | 🔴         | Claude wrote it                                                                                                  | [query-client.ts:5-13](../src/shared/services/query-client.ts#L5-L13)                                                                                          |
| `persistOptions` + `shouldDehydrateQuery` filter          | 🟡         | Wrote it; `queryKey[0] \|\|` (always true), `"artworks"` typo, missing `false` branch, kept `if` around the `return` | [query-client.ts:15-25](../src/shared/services/query-client.ts#L15-L25)                                                                                        |
| Return the condition instead of `if` → `true`/`false`     | 🟡         | Asked "why not use if?"; got it after the explanation                                                            | [query-client.ts:20-22](../src/shared/services/query-client.ts#L20-L22)                                                                                        |
| Providers file outside `app/` (`AppProviders`)            | 🟢         | My idea from an old project; argued it; first draft had fonts, splash and duplicate setup inside (I-3)           | [app-providers.tsx](../src/providers/app-providers.tsx)                                                                                                        |
| A hook can only read a context **inside** its provider    | 🔴         | Explained; got the `RootNavigator` shape from Claude after two tries                                             | [src/app/\_layout.tsx:20-28](../src/app/_layout.tsx#L20-L28)                                                                                                   |
| Splash held until fonts **and** auth (`ready`)            | 🔴         | Renamed `loaded` to `ready` without the auth part; Claude wrote the block                                        | [src/app/\_layout.tsx:29-47](../src/app/_layout.tsx#L29-L47)                                                                                                   |
| `fontError` fallback so the splash can't hang             | 🟢         | Brought it from my old project                                                                                   | [src/app/\_layout.tsx:37-41](../src/app/_layout.tsx#L37-L41)                                                                                                   |
| `Stack.Protected` groups                                  | 🟡         | Left a plain `<Stack />` twice; wrote the `(app)` group from the `(auth)` model                                  | [src/app/\_layout.tsx:48-56](../src/app/_layout.tsx#L48-L56)                                                                                                   |
| Temporary test buttons (try/catch, show `code`)           | 🔴         | Asked Claude to make them                                                                                        | [login.tsx](../src/app/%28auth%29/login.tsx)                                                                                                                   |
| `git pull --rebase` after a rejected push                 | 🟡         | "Huh, I have to pull?!"; explained only                                                                          |                                                                                                                                                                |

**Good arguments I made:** `AppProviders` in its own app-level folder for a clean, scalable root layout; handling `fontError` so a font failure can't freeze the splash.

**Identified issues in this issue:** I-3, I-6, I-7 (new).

**Owed (🔴, I write these next time they come up):** `createContext` + value type, provider state + startup effect, the persister setup, the `RootNavigator` split, the `ready` / splash block, try/catch test buttons.

### B1-07 · Route Shells & Tab Bar

| Concept                                                   | Confidence | Evidence                                                                                                         | Where                                                                                                                                                          |
| --------------------------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Stack layout without headers (`screenOptions`)            | 🟢         | Got the `(auth)` model; wrote `(app)` with its two `Stack.Screen` children alone, correct first try              | [(app)/\_layout.tsx](../src/app/%28app%29/_layout.tsx)                                                                                                         |
| Stack screen over tabs vs a hidden tab                    | 🟡         | Asked "artworks will be views, so why a stack screen?"; explained (tab bar hidden, back to origin, history)      | [(app)/\_layout.tsx](../src/app/%28app%29/_layout.tsx)                                                                                                         |
| Placeholder shells                                        | 🟡         | Asked "do I have to do this for every screen?"; copied Home's artwork button into every shell, auth ones too, where the guard blocks it (I-3) | [src/app/](../src/app/)                                                                                                                                        |
| `router.push` with a URL path (groups not in the URL)     | 🟢         | Wrote `router.push("/register")` alone                                                                           | [login.tsx](../src/app/%28auth%29/login.tsx)                                                                                                                   |
| Let the guard navigate after `signIn`                     | 🟡         | Wrote `(signIn("test@test.com", ...), router.push("/profile"))`: invented credentials (I-2), comma instead of `await`, manual push; fixed after explanation | [login.tsx:8-10](../src/app/%28auth%29/login.tsx#L8-L10)                                                                                                       |
| TODO comments for temporary aids                          | 🟡         | Wrong ticket number, TODOs left where nothing was temporary, `TEMP: B1-06` kept after being told (I-3)           | [saved.tsx:9](../src/app/%28app%29/%28tabs%29/saved.tsx#L9)                                                                                                    |
| `useLocalSearchParams` + destructuring `{ id }`           | 🟡         | Asked if it can go in a `Text`; missing import; put `{id}` inside a button that pushed the same route (I-3)      | [artwork/[id].tsx:5](../src/app/%28app%29/artwork/%5Bid%5D.tsx#L5)                                                                                             |
| `Tabs.Screen` + `tabBarAccessibilityLabel` + `backBehavior` | 🟢       | Got Home as the model; wrote Saved and Profile alone, correct                                                    | [(tabs)/\_layout.tsx](../src/app/%28app%29/%28tabs%29/_layout.tsx)                                                                                             |
| `tabBarIcon` with `focused`: ternary between two icons    | 🔴         | Destructured `focused` but never used it (I-6), asked "something like this?"; Claude gave the ternary            | [(tabs)/\_layout.tsx:12-17](../src/app/%28app%29/%28tabs%29/_layout.tsx#L12-L17)                                                                               |
| `fill={focused ? color : "none"}`                         | 🟢         | Wrote the Heart alone; then changed active size to 28 without the spec saying so (I-2)                           | [(tabs)/\_layout.tsx:24-30](../src/app/%28app%29/%28tabs%29/_layout.tsx#L24-L30)                                                                               |
| Wrapper around a navigator passing `children` (`AppTabs`) | 🔴         | My idea from an old project; Claude wrote the component                                                          | [app-tabs.tsx](../src/shared/components/layout/app-tabs/app-tabs.tsx)                                                                                          |
| `useThemeColor` array form                                | 🔴         | Claude wrote it                                                                                                  | [app-tabs.tsx:8-12](../src/shared/components/layout/app-tabs/app-tabs.tsx#L8-L12)                                                                              |
| `useSafeAreaInsets` (hook at the top)                     | 🟡         | Called the hook inline inside `tabBarStyle`; moved it up, but named the number `insets`                          | [app-tabs.tsx:13](../src/shared/components/layout/app-tabs/app-tabs.tsx#L13)                                                                                   |
| `tabBarStyle`: height + inset, no border, no shadow       | 🟢         | Wrote it alone from the bullet list                                                                              | [app-tabs.tsx:23-29](../src/shared/components/layout/app-tabs/app-tabs.tsx#L23-L29)                                                                            |
| Custom `tabBarButton` (`PlatformPressable`, no ripple)    | 🔴         | Spotted the ripple myself; Claude wrote the fix                                                                  | [app-tabs.tsx:30-36](../src/shared/components/layout/app-tabs/app-tabs.tsx#L30-L36)                                                                            |
| Component folder + `index.ts` + barrels                   | 🟢         | My convention; wrote all barrels; got confused by a stale TS server error                                        | [components/index.ts](../src/shared/components/index.ts)                                                                                                       |
| SVG with `react-native-svg` (`FilledHouse` door cut-out)  | 🔴         | Claude wrote it                                                                                                  | [filled-house.tsx](../src/shared/components/layout/filled-house/filled-house.tsx)                                                                              |
| `ColorValue` vs `string`                                  | 🔴         | Hit the type error ("it's so weird"); Claude's typing mistake, explained                                         | [filled-house.tsx:6](../src/shared/components/layout/filled-house/filled-house.tsx#L6)                                                                         |
| Ring with a gap (nested circles, transparent border)      | 🔴         | Explained, then asked for the whole component                                                                    | [tab-avatar.tsx](../src/shared/components/layout/tab-avatar/tab-avatar.tsx)                                                                                    |
| `expo-image` takes `style`, not `className`               | 🔴         | Explained only (Uniwind maps RN core components)                                                                 | [tab-avatar.tsx:21-29](../src/shared/components/layout/tab-avatar/tab-avatar.tsx#L21-L29)                                                                      |

**Good arguments I made:** tab bar and layout pieces in `shared/components/layout/` so `src/app/` stays routes-only; one folder + `index.ts` per component with barrels up the tree; the `AppTabs` wrapper from my old project; a DiceBear `lorelei` stand-in for the avatar instead of a plain circle.

**Identified issues in this issue:** I-2, I-3, I-6.

**Owed (🔴, I write these next time they come up):** the `focused` ternary, the `AppTabs` wrapper, `useThemeColor` array form, the `tabBarButton` override, the `FilledHouse` SVG, the ring-with-gap avatar, `ColorValue` typing.

---

## B2-01 · Login View

Expected concepts: safe-area insets, lookup objects, wrapper components, borrowing library prop types, variants vs states, conditional rendering, compound components, TanStack Form fields, controlled inputs, refs, form state, server errors on a field.

### Components and layout

| Concept                                                   | Confidence | Evidence                                                                                                         | Where                                                                                                                                                          |
| --------------------------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Default prop values                                       | ✅         | Wrote them everywhere without help                                                                               | [screen-container.tsx:14-17](../src/shared/components/layout/screen-container/screen-container.tsx#L14-L17)                                                    |
| Safe-area `edges` prop                                    | 🟢         | Wrote it; ternary slipped outside its key once, fixed it right away                                              | [screen-container.tsx:26-27](../src/shared/components/layout/screen-container/screen-container.tsx#L26-L27)                                                    |
| Nested `<Text>` styling one part                          | ✅         | Understood at once                                                                                               | [logo/index.tsx](../src/shared/components/ui/logo/index.tsx)                                                                                                   |
| Lookup object instead of ternaries                        | 🟢         | First tried a ternary; then wrote Logo `sizes` and Button `variants` alone                                       | [logo/index.tsx:6](../src/shared/components/ui/logo/index.tsx#L6), [button/index.tsx:26](../src/shared/components/ui/button/index.tsx#L26)                    |
| String union types (one value)                            | 🟡         | Typed as an array twice (I-1)                                                                                    | [button/index.tsx:9](../src/shared/components/ui/button/index.tsx#L9)                                                                                          |
| `as const`                                                | 🟡         | Used after explanation; already in B1 without noticing                                                           | [button/index.tsx:47](../src/shared/components/ui/button/index.tsx#L47)                                                                                        |
| Template-literal `className` composition                  | 🟢         | Wrote it; I-4 slips                                                                                              | [button/index.tsx:56](../src/shared/components/ui/button/index.tsx#L56)                                                                                        |
| `import { X as Y }` (name clash)                          | 🟢         | Asked why; got the SQL alias analogy                                                                             | [button/index.tsx:1](../src/shared/components/ui/button/index.tsx#L1)                                                                                          |
| Variants (look) vs states (behavior)                      | ✅         | Proposed variants myself; argued it well                                                                         | [button/index.tsx:26-47](../src/shared/components/ui/button/index.tsx#L26-L47)                                                                                 |
| Shared UI holds no business logic (`onPress` comes in)    | ✅         | "Exactly, that's what I said"                                                                                    | [button/index.tsx](../src/shared/components/ui/button/index.tsx)                                                                                               |
| Wrapper component                                         | 🟢         | Built the Button wrapper                                                                                         | [button/index.tsx](../src/shared/components/ui/button/index.tsx)                                                                                               |
| `Omit<ComponentProps<typeof X>, "...">`                   | 🟡         | "I don't get it", "genuinely new"; asked for the code; reused it in FormField                                    | [button/index.tsx:5-7](../src/shared/components/ui/button/index.tsx#L5-L7), [form-field.tsx:7-8](../src/shared/components/ui/forms/form-field/form-field.tsx#L7-L8) |
| `...rest`: collect, then spread first                     | 🟡         | "I don't get the rest part", asked for the whole thing; did it alone in FormField                                | [button/index.tsx:24,53](../src/shared/components/ui/button/index.tsx#L53), [form-field.tsx:24,48](../src/shared/components/ui/forms/form-field/form-field.tsx#L48) |
| Discriminated-union TS error (`feedbackVariant`)          | 🔴         | Claude found and fixed it                                                                                        | [button/index.tsx:7,54](../src/shared/components/ui/button/index.tsx#L54)                                                                                      |
| Conditional rendering `{cond && <X />}`                   | 🟢         | Used it correctly in several places                                                                              | [button/index.tsx:64](../src/shared/components/ui/button/index.tsx#L64)                                                                                        |
| Overlay that keeps width (`opacity-0` + `absolute`)       | 🟡         | Spinner placed inside the Label twice (I-3)                                                                      | [button/index.tsx:58-64](../src/shared/components/ui/button/index.tsx#L58-L64)                                                                                 |
| Leading icon as a `ReactNode` prop                        | 🔴         | Claude wrote it                                                                                                  | [button/index.tsx:58](../src/shared/components/ui/button/index.tsx#L58)                                                                                        |
| `return null` vs an empty element                         | ✅         | "OOOH I GET IT"                                                                                                  | [form-error.tsx:7](../src/shared/components/ui/forms/form-error/form-error.tsx#L7)                                                                             |
| Field error vs form-level error                           | 🟢         | First merged them; now clear                                                                                     | [form-error.tsx](../src/shared/components/ui/forms/form-error/form-error.tsx), [form-field.tsx:31](../src/shared/components/ui/forms/form-field/form-field.tsx#L31) |
| Compound components (`TextField`, `Label.Text`, `InputGroup`) | 🟢     | Asked "do I change every input?"; then understood one component serves all fields                                | [form-field.tsx:36-78](../src/shared/components/ui/forms/form-field/form-field.tsx#L36-L78)                                                                   |
| Overriding library styles with `className`                | 🟡         | `border-muted`, duplicate `focus:` outside the ternary                                                           | [form-field.tsx:50-52](../src/shared/components/ui/forms/form-field/form-field.tsx#L50-L52)                                                                   |
| `useState` toggle                                         | 🔴         | Claude wrote the eye toggle                                                                                      | [form-field.tsx:32](../src/shared/components/ui/forms/form-field/form-field.tsx#L32)                                                                          |
| Pressable + accessibility label                           | 🔴         | Claude wrote it                                                                                                  | [form-field.tsx:56-67](../src/shared/components/ui/forms/form-field/form-field.tsx#L56-L67)                                                                   |
| Props passed in vs computed inside (`isDisabled`)         | 🟡         | Computed it from errors, then put it in `secureTextEntry` (I-2)                                                  | [form-field.tsx:23,36](../src/shared/components/ui/forms/form-field/form-field.tsx#L36)                                                                       |

### Forms

| Concept                                                   | Confidence | Evidence                                                                                                         | Where                                                                                                                                                          |
| --------------------------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Reading field state (`meta.errors`, `isBlurred`, `submissionAttempts`) | 🟡 | Invented `field.state.isInvalid` twice; got it after the steps                                                  | [form-field.tsx:26-31](../src/shared/components/ui/forms/form-field/form-field.tsx#L26-L31)                                                                   |
| Number in `&&` renders `0` (crash in RN)                  | 🟡         | Explained only                                                                                                   | [form-field.tsx:26](../src/shared/components/ui/forms/form-field/form-field.tsx#L26)                                                                          |
| Controlled input (`value`, `onChangeText`, `onBlur`)      | 🟢         | Wrote it straight away                                                                                           | [form-field.tsx:44-46](../src/shared/components/ui/forms/form-field/form-field.tsx#L44-L46)                                                                   |
| `useForm` (defaults, validators, `onSubmit`)              | 🟡         | "Did I create a function named like that?"; wrote it from the example                                            | [use-login-form.ts:7-13](../src/features/auth/use-login-form.ts#L7-L13)                                                                                        |
| Validation timing (show after blur or submit)             | 🟡         | Explained, not argued yet                                                                                        | [use-login-form.ts:9-13](../src/features/auth/use-login-form.ts#L9-L13), [form-field.tsx:30](../src/shared/components/ui/forms/form-field/form-field.tsx#L30) |
| `shared/` vs `features/` (where logic lives)              | 🟡         | Hook landed in `shared/hooks` (I-3)                                                                              | [features/auth/](../src/features/auth/)                                                                                                                        |
| `form.Field` render function                              | 🟢         | Wrote both fields in my draft                                                                                    | [login.tsx:30-64](../src/app/%28auth%29/login.tsx#L30-L64)                                                                                                     |
| Screen layout with spacing classes                        | 🔴         | Claude wrote the final layout                                                                                    | [login.tsx](../src/app/%28auth%29/login.tsx)                                                                                                                   |
| Keyboard props via `...rest`                              | 🟢         | Wrote them; one prop on the wrong field (I-3)                                                                    | [login.tsx:30-64](../src/app/%28auth%29/login.tsx#L30-L64)                                                                                                     |
| `useRef` + `.focus()`                                     | 🟡         | Ref attached to nothing, focus on the wrong field, then fixed                                                    | [login.tsx:16,40](../src/app/%28auth%29/login.tsx#L40)                                                                                                         |
| `useSelector(form.store, ...)`                            | 🟢         | Wrote it; caught the deprecated `useStore` warning                                                               | [login.tsx:17-18](../src/app/%28auth%29/login.tsx#L17-L18)                                                                                                     |
| try / catch around an async call                          | 🔴         | Claude wrote it                                                                                                  | [use-login-form.ts:24-38](../src/features/auth/use-login-form.ts#L24-L38)                                                                                      |
| Server error on a field (`setFieldMeta`, `onServer`)      | 🔴         | Claude wrote it                                                                                                  | [use-login-form.ts:29](../src/features/auth/use-login-form.ts#L29)                                                                                             |
| Immutable update `{ ...prev, x }`                         | 🔴         | Claude wrote it                                                                                                  | [use-login-form.ts:17-20](../src/features/auth/use-login-form.ts#L17-L20)                                                                                      |
| Form `listeners.onChange`                                 | 🔴         | Claude wrote it                                                                                                  | [use-login-form.ts:14-22](../src/features/auth/use-login-form.ts#L14-L22)                                                                                      |

**Good arguments I made:** dropping `stickyBottom` (the ticket was wrong); keeping my folder structure over the ticket's; Logo size `"auth"` because Register reuses it; variants over a fully custom Button.

**Identified issues in this issue:** I-1, I-2, I-3, I-4, I-5 (see the table at the top).

**Owed (🔴, I write these next time they come up):** the eye toggle (`useState` + Pressable), the button icon slot, try/catch + `setFieldMeta` + listener, the Login layout.

**Decisions (for the PR):**

- `ScreenContainer` lives in `shared/components/layout/`, and the other four in `ui/` with kebab-case folders. The ticket and GitHub issues #8, #13, #19 and #26 were updated to match.
- No `stickyBottom`: the tab bar is pinned by the navigator, and the sticky search lives in the Home list (#15). Removed from the ticket and GitHub #8.
- `ScreenContainer` gets an `edges` prop (default `["top", "bottom"]`). Tab screens pass `["top"]` because the tab bar owns the bottom inset (issue line 3704–3708).
- Logo size is `"auth"`, not `"login"`, because Register reuses it. The ticket and GitHub #8 were updated to match.
- Button: all four variants are typed, but only `primary` is finished. `feedbackVariant="none"`: pressed means a colour change only, with no HeroUI scale or highlight.
- Loading keeps the button width by hiding the label with `opacity-0` and overlaying an `absolute` spinner.
- Validation timing: `LoginSchema` runs on change, blur and submit, and FormField shows errors only after blur (`isBlurred`) or a submit attempt. So there are no errors on first typing, errors appear on leaving the field, and they clear as soon as the value is fixed.
- The button uses `canSubmit`, so it stays disabled until both fields are valid.
- The wrong-password error goes into the password field's `errorMap.onServer` via `setFieldMeta`, and a form `listeners.onChange` clears it.
- **Still to test on the phone:** the pressed colour (`active:`), the label staying black when invalid, and the keyboard-open layout.

---

## B2-02 · Register View

Expected concepts: cross-field validation (`confirmPassword` re-checks when `password` changes), field `listeners` / `onChangeListenTo`, `BackButton` with `router.back()`, `ChevronLeft` icon, helper text replaced by the error.
Seen: ScreenContainer, FormField, FormError, Button, `useForm`, `form.Field`, refs + return key, `useSelector`, try/catch + server error on a field (🔴 owed), the screen layout (🔴 owed).

### BackButton

| Concept                                                   | Confidence | Evidence                                                                                                         | Where                                                                                                                                                          |
| --------------------------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pressable icon button + accessibility role/label          | 🟡         | Wrote it from the eye toggle (🔴 owed from B2-01); first draft had a `route` prop pushing a route, never destructured | [back-button/index.tsx](../src/shared/components/ui/back-button/index.tsx)                                                                                     |
| Function type for a callback prop `() => void`            | 🟡         | Typed `onPress?: boolean` (I-2); fixed after the review                                                          | [back-button/index.tsx:6](../src/shared/components/ui/back-button/index.tsx#L6)                                                                               |
| `??` fallback with a function (`onPress ?? router.back`)  | 🟡         | Asked "how exactly with ??"; wrote `onPress ?? \|\| () => ...`; then put it in my own words correctly ("does onPress exist? if not, use the preset") | [back-button/index.tsx:14](../src/shared/components/ui/back-button/index.tsx#L14)                                                                             |
| Pass a function, don't call it (`router.back` vs `router.back()`) | 🟡 | Explained with the `?? ""` example; used it right                                                                | [back-button/index.tsx:14](../src/shared/components/ui/back-button/index.tsx#L14)                                                                             |
| Pressed state + shape on the touch target (`rounded-full active:bg-default`) | 🟡 | Reused my ghost variant's `active:`, but put the classes on the icon instead of the Pressable (I-3)              | [back-button/index.tsx:13](../src/shared/components/ui/back-button/index.tsx#L13)                                                                             |
| Negative margin to line an icon up with the edge (`-ml-1.5`) | 🔴      | Claude gave the class                                                                                            | [back-button/index.tsx:13](../src/shared/components/ui/back-button/index.tsx#L13)                                                                             |
| YAGNI: the parent decides visibility, not the component   | 🟡         | Wanted to keep `isVisible` (copied from the eye toggle) for a future top bar; agreed to drop it after the challenge | [back-button/index.tsx](../src/shared/components/ui/back-button/index.tsx)                                                                                     |

### Form and screen

| Concept                                                   | Confidence | Evidence                                                                                                         | Where                                                                                                                                                          |
| --------------------------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Zod 4 `.refine` skipped while fields are invalid → `when` | 🟡         | New; wrote the line from the example; my summary mixed up `when` (should it run?) and the refine (did it pass?)   | [auth.ts:18-22](../src/shared/schemas/auth.ts#L18-L22)                                                                                                         |
| Form-level schema re-runs on every change (no `onChangeListenTo`) | 🟡 | Proposed "logical to check on change" without the why; confirmed on Android                                     | [use-register-form.ts:13-17](../src/features/auth/use-register-form.ts#L13-L17)                                                                                |
| `useForm` hook (defaults, validators, `onSubmit`)         | 🟢         | Wrote `useRegisterForm` cold from my Login hook; up from 🟡                                                      | [use-register-form.ts](../src/features/auth/use-register-form.ts)                                                                                              |
| try / catch + server error on a field (`setFieldMeta`)    | 🟢         | Was 🔴 owed; wrote it cold on the right field; message paraphrased instead of the docs' text (I-8)               | [use-register-form.ts:28-45](../src/features/auth/use-register-form.ts#L28-L45)                                                                                |
| Form `listeners.onChange` clearing the server error       | 🟡         | Was 🔴 owed; copied it but kept `"password"` instead of `"email"` (I-3)                                          | [use-register-form.ts:18-26](../src/features/auth/use-register-form.ts#L18-L26)                                                                                |
| One object param (`signUp({ ... })`)                      | 🟡         | Passed three args again (I-7, third time); called the object "the array thingy"                                  | [use-register-form.ts:29-33](../src/features/auth/use-register-form.ts#L29-L33)                                                                                |
| Screen layout with spacing classes                        | 🟡         | Was 🔴 owed (Claude wrote Login's); wrote Register myself; many Login leftovers (placeholders, "Sign in", `push`) | [register.tsx](../src/app/%28auth%29/register.tsx)                                                                                                             |
| Return-key chain over four fields with refs               | 🟡         | First draft had one ref shared by both password fields and username focusing password (I-3); fixed after the list | [register.tsx:17-19](../src/app/%28auth%29/register.tsx#L17-L19)                                                                                               |
| `autoComplete="new-password"` on sign-up                  | 🟡         | Given in the step list; applied it                                                                               | [register.tsx:78,98](../src/app/%28auth%29/register.tsx#L78)                                                                                                   |
| `router.back` vs `push` vs `dismissTo` (navigation history) | 🟡       | Argued `push("/login")`; conceded after §3.6 (Login is the root, `push` stacks a second one)                     | [register.tsx:122](../src/app/%28auth%29/register.tsx#L122)                                                                                                    |

**Good arguments I made:** a component should be configurable (the `route` idea, which `onPress` already covers); the "Log in" link should name its destination, which led to `dismissTo` instead of a bare `back()`.

**Identified issues in this issue:** I-2, I-3, I-7 (third time), I-8 (new).

**Paid off from B2-01's Owed:** the eye-toggle Pressable pattern (via BackButton), try/catch + `setFieldMeta` + listener, the screen layout.

**Owed (🔴, I write these next time they come up):** the negative-margin edge alignment.

**Decisions (for the PR):**

- Zod 4 skips an object `.refine` while any field is invalid, so "Passwords don't match" never showed with an empty username. `RegisterSchema`'s refine gets `when: () => true` (form values are always strings, so the compare can't crash).
- No `onChangeListenTo`: the form-level `RegisterSchema` re-runs on every change. Confirmed on Android: editing Password clears or brings back the mismatch error.
- `ChangePasswordSchema` has the same `.refine` bug. Fix it in B6-02.
- BackButton folder is `ui/back-button/` (kebab-case convention), not the ticket's `ui/BackButton`.
- Chevron uses BackButton's default `router.back()` (generic, Art View reuses it). The "Log in" link uses `router.dismissTo("/login")`: it names Login, and `push` would stack a second Login, so Android back on it would return to Register instead of exiting (Doc §3.6). After `signUp`, no navigation: the `Stack.Protected` guard switches to the tabs.
- Register keeps the Login-style Logo + "Create your account" subtitle instead of the spec's `display` title (my choice; deviates from `Register.dc.html` / UI §5.3).
- **Before the PR:** the username helper at [register.tsx:37](../src/app/%28auth%29/register.tsx#L37) must be the exact docs text with `_`, not `-`.

---

## B2-03 · Auth Error Mapping

Expected concepts: a pure mapping function with a lookup table, a typed `context` union, a result object `{ target, message }`, applying it to the form (field or form-level).
To argue: TanStack offers two ways to set server errors (`setFieldMeta` vs an `onSubmitAsync` validator that returns field errors). I pick one with arguments.
Seen: lookup object, string unions, server error on a field (🟢 since B2-02), FormError.

| Concept                                                   | Confidence | Evidence                                                                                                         | Where                                                                                                                                                          |
| --------------------------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Module-level `let` as state that lives until app restart  | 🟡         | Wrote the counter; checked before incrementing (5th attempt didn't trigger), hid `++` inside the thrown object, typo `failedLoggins`; asked "`++` on top of what?" | [api.ts:6,25-36](../src/features/auth/api.ts#L25-L36)                                                                                                          |
| Lookup design: nested object vs array of rows             | 🔴         | Proposed an array of rows; "not too sure, go with what you recommend"                                            | [map-auth-error.ts](../src/features/auth/map-auth-error.ts)                                                                                                    |
| `Record<Union, Partial<Record<string, T>>>` + result types | 🔴        | Claude wrote the types and the `login` block                                                                     | [map-auth-error.ts:3-30](../src/features/auth/map-auth-error.ts)                                                                                               |
| Filling a lookup table from a spec table                  | 🟡         | Wrote the other three blocks: `any: GENERIC` keys, an invented register `invalid-credential` row, wrong messages and target (I-2, I-8) | [map-auth-error.ts:39-63](../src/features/auth/map-auth-error.ts)                                                                                              |
| Shared constants for repeated results                     | 🟡         | Used them; added an `EMAIL_IN_USE` constant used once                                                            | [map-auth-error.ts:9-25](../src/features/auth/map-auth-error.ts)                                                                                               |
| Read an unknown error's code safely (`?.`, `?? ""`) + `?? GENERIC` | 🟢 | Wrote the two-line body from the hints, correct first try                                                        | [map-auth-error.ts:72-73](../src/features/auth/map-auth-error.ts)                                                                                              |
| Validator vs side effect (`onSubmitAsync` vs `catch`)     | 🟡         | Picked `onSubmitAsync` ("if TanStack can do it…"); agreed after the side-effect argument                         | [use-login-form.ts](../src/features/auth/use-login-form.ts)                                                                                                    |
| `setErrorMap({ onServer: { form, fields } })`             | 🟡         | "I don't really get it"; thought `"undefined"` was a target; then set all three fields with made-up messages; got the `form` branch from Claude, wrote the field branch after the trace | [map-auth-error.ts:75-89](../src/features/auth/map-auth-error.ts)                                                                                              |
| Computed object key `{ [key]: value }`                    | 🟡         | Explained; used it in the field branch                                                                           | [map-auth-error.ts:87](../src/features/auth/map-auth-error.ts)                                                                                                 |
| Loosely typed `AnyFormApi` vs a fully typed `formApi`     | 🔴         | Hit "`{ fields: {} }` is not assignable to `undefined`" in the listener (Claude's mistake); Claude gave the `clearAuthError` signature, I wrote the body | [map-auth-error.ts:91-93](../src/features/auth/map-auth-error.ts)                                                                                              |
| One `useSelector` per value                               | 🟡         | Passed a second selector as the 3rd arg (a comparator, I-5); imported the helpers into the screen; named the message const `mapAuthError` | [register.tsx:22-25](../src/app/%28auth%29/register.tsx#L22-L25)                                                                                               |
| Cast a library type that's too narrow (`as string \| undefined`) | 🔴  | Claude gave it                                                                                                   | [register.tsx:24](../src/app/%28auth%29/register.tsx#L24)                                                                                                      |
| Prettier vs Windows CRLF (`core.autocrlf`)                | 🟡         | `pnpm check` failed on 61 untouched files; picked `"endOfLine": "auto"` myself                                   | [.prettierrc](../.prettierrc)                                                                                                                                  |

**Good arguments I made:** none argued through this time; I deferred on the lookup design and conceded the validator one. Next time, propose with a reason.

**Identified issues in this issue:** I-2 (invented table row, hardcoded messages instead of `result.message`), I-5 (`ApplyAuthError`, `useSelector`'s 3rd arg), I-8 (messages in the table).

**Owed (🔴, I write these next time they come up):** nested `Record` types for a lookup, the `AnyFormApi` helper typing, the `as` cast for a too-narrow library type, choosing a lookup structure myself.

**Decisions (for the PR):**

- Server errors are set in `onSubmit`'s `catch` with one `formApi.setErrorMap({ onServer: { form, fields } })` call (replaces `setFieldMeta`: it sets the form-level error and every field's `onServer` at once, and fields not listed are cleared; checked in form-core 1.33.5 `setErrorMap`), not in a `validators.onSubmitAsync`. A validator should only check data; `signIn` / `signUp` have side effects (session in AsyncStorage). The mapping helper is needed either way, and the `catch` + listener already works on both forms.
- The lookup is a nested object, one block per context (`Record<AuthErrorContext, …>`), not an array of rows: no first-match ordering bug (`network-request-failed` is both generic and context-specific), and TypeScript checks every context is covered. Shared results (`NETWORK`, `TOO_MANY`, `GENERIC`) are constants so each message is written once. Unknown codes fall back to `GENERIC` with `??`. (Claude's recommendation; I wasn't sure.)
- The union type is `AuthErrorContext`, not `AuthContext`, which is already the React context in `use-auth.ts`.
- Bug found: `<FormError />` got no `message` on Login and Register, so form-level errors could never show. Fixed by reading the form-level error with `useSelector`.
- Both form listeners call `clearAuthError` (one `setErrorMap({ onServer: { fields: {} } })`), so field **and** form-level server errors clear on the next edit. It lives next to `applyAuthError` and takes `AnyFormApi`, because the typed `formApi` declares `onServer` as `undefined`.
- Mock `signIn`: a module-level `failedLogins` counter; the 5th wrong login in a row throws `auth/too-many-requests`, success resets it, app restart resets it.
- `.prettierrc` gets `"endOfLine": "auto"`: with `core.autocrlf=true`, Windows checkouts are CRLF and `pnpm check` failed on every file.
- **Before the PR:** rename `mapAuthError` → `formError` in [login.tsx:19,71](../src/app/%28auth%29/login.tsx#L19); add the "Something went wrong. Try again." row to Doc §9.3.

---

## B2-04 · Auth Navigation & Back Rules

Expected concepts: the navigation stack, Android hardware back, resetting the stack on auth change, keyboard closing before back.
Seen: protected routes (B1), `router.push`.

| Concept                                                   | Confidence | Evidence                                                                                                         | Where                                                                                                                                                          |
| --------------------------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Protected routes drop the other group's history on auth change | 🟢    | Ran login, register and sign-out, then back: always exits; no stack reset needed                                 | [src/app/\_layout.tsx:51-56](../src/app/_layout.tsx#L51-L56)                                                                                                   |
| Testing navigation against a spec table on a device       | 🟢         | Ran all 7 rows on Android myself, all pass                                                                       | [github_issues.md B2-04](github_issues.md)                                                                                                                      |
| Splash held until auth resolves (no Login flash)          | 🟡         | Confirmed on restart with a stored session; the block itself is still owed from B1-06                            | [src/app/\_layout.tsx:37-48](../src/app/_layout.tsx#L37-L48)                                                                                                   |
| Stack initial route (`unstable_settings.anchor`)          | 🔴         | Explained only; not needed, cold start opens Login                                                               | [(auth)/\_layout.tsx](../src/app/%28auth%29/_layout.tsx)                                                                                                       |

**Good arguments I made:** kept `landing.tsx` as a planned intro screen after the core features; ran the cold-start test before deciding, and it showed Login, so no change was needed.

**Identified issues in this issue:** none.

**Decisions (for the PR):**

- Every row of the B2-04 table passes on Android with the existing code; no fix was needed. `Stack.Protected` already removes the auth screens after sign-in and the tabs after sign-out, so no manual stack reset (Doc §3.1).
- `src/app/(auth)/landing.tsx` stays as a stub for a future intro screen (my choice, out of scope for B2). Cold start opens Login, not Landing. If that ever changes, set `export const unstable_settings = { anchor: "login" }` in `(auth)/_layout.tsx`.

**Batch B2 done.** Leftovers before the B2 PR: rename `mapAuthError` → `formError` in [login.tsx:19,71](../src/app/%28auth%29/login.tsx#L19); add the "Something went wrong. Try again." row to Doc §9.3; the username helper at [register.tsx:41](../src/app/%28auth%29/register.tsx#L41) needs the en dash `3–20` and no trailing space.

---

# Present

## B3-01 · Home View: Artist of the Day

Expected concepts: TanStack Query hooks (`useInfiniteQuery`), query keys, `FlashList`, `expo-image`, image aspect ratio from `onLoad`, splitting a screen into feature components.
Seen: TanStack Query client (B1), mock API (B1), ScreenContainer `edges`.

| Concept                                                   | Confidence | Evidence                                                                                                         | Where                                                                                                                                                          |
| --------------------------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Discriminated union for screen modes (`HomeMode`)         | 🟢          | Wrote it in the first session (help not recorded)                                                                | [home-mode.ts](../src/features/home/home-mode.ts)                                                                                                              |
| `useInfiniteQuery` hook (key, `initialPageParam`, `getNextPageParam`) | 🟢          | Wrote it in the first session (help not recorded)                                                                | [use-artist-works.ts](../src/features/artworks/hooks/use-artist-works.ts)                                                                                      |
| Props type wrapped twice `{ mode }: { mode: Props }`      | 🟡          | Fixed after explanation                                                                                          | [adaptive-hero.tsx:10](../src/features/home/components/adaptive-hero/adaptive-hero.tsx#L10)                                                                    |
| Call once, store the result; compute after the early return | 🟢          | Called `artistOfTheDay()` 4×, asked "no issue if I spam it?"; fixed both alone after the hint                    | [adaptive-hero.tsx:11-15](../src/features/home/components/adaptive-hero/adaptive-hero.tsx#L11-L15)                                                             |
| Relative import breaks after a move → `@/` alias          | 🟡          | `../home-mode` failed `tsc` after the folder move (I-3); fixed after the hint                                    | [adaptive-hero.tsx:5](../src/features/home/components/adaptive-hero/adaptive-hero.tsx#L5)                                                                      |
| Natural aspect ratio: `onLoad` size in state + 4:5 fallback | 🟡          | Wrote it from Claude's example, correct first try                                                                | [artwork-feed-card.tsx](../src/features/artworks/components/artwork-feed-card/artwork-feed-card.tsx)                                                           |
| Use the real schema type, not a made-up one               | 🟡          | Typed `artwork` as `{ imageUrl: string }` (I-2); switched to `ArtworkListItem`                                   | [artwork-feed-card.tsx:10-12](../src/features/artworks/components/artwork-feed-card/artwork-feed-card.tsx)                                                     |
| Optional parts: `[a, b].filter(Boolean).join(" · ")`      | 🟢          | First `artwork.filter(...)` on one object (I-1); then wrote `.filter(Boolean)` alone, neater than the hint; forgot `formatYear` once | [artwork-feed-card.tsx:19-20](../src/features/artworks/components/artwork-feed-card/artwork-feed-card.tsx#L19-L20)                                             |
| Prop vs state: who knows the value (`onError` → `failed`) | 🟡          | Made `failedToLoad` a prop the parent can't know (I-2); fixed after "props are arguments, state is what it discovers" | [artwork-feed-card.tsx:21,51](../src/features/artworks/components/artwork-feed-card/artwork-feed-card.tsx)                                                     |
| Ternary that swaps only part of the tree                  | 🟡          | Error branch replaced the whole card, caption gone (I-3); fixed                                                  | [artwork-feed-card.tsx:32-54](../src/features/artworks/components/artwork-feed-card/artwork-feed-card.tsx#L32-L54)                                             |
| `router.push({ pathname, params })` object form           | 🟡          | "Didn't know about it"; used from Claude's snippet                                                               | [artwork-feed-card.tsx:23-27](../src/features/artworks/components/artwork-feed-card/artwork-feed-card.tsx#L23-L27)                                             |
| One named handler instead of a repeated inline one        | 🟢          | Wrote `openArtwork` alone after the push appeared 3×                                                             | [artwork-feed-card.tsx:23-27](../src/features/artworks/components/artwork-feed-card/artwork-feed-card.tsx#L23-L27)                                             |
| Infinite query data: `data?.pages.flatMap(...) ?? []`     | 🟡          | Wrote it from the example; asked "where does infinite query fit?"                                                | [index.tsx:11](../src/app/%28app%29/%28tabs%29/index.tsx#L11)                                                                                                  |
| `FlashList` (`data`, `keyExtractor`, `renderItem`) + recycling | 🟡          | "That's new to me"; wrote it from the example                                                                    | [index.tsx:14-25](../src/app/%28app%29/%28tabs%29/index.tsx#L14-L25)                                                                                           |
| A list needs a bounded parent (`flex-1`, no outer scroll) | 🟡          | Removed `scrollable` myself; nothing rendered until Claude dropped `items-center`; asked "how does this work?"   | [index.tsx:13](../src/app/%28app%29/%28tabs%29/index.tsx#L13)                                                                                                  |
| `ListHeaderComponent` + `ItemSeparatorComponent`          | 🟡          | Wrote both from the examples                                                                                     | [index.tsx:15-21](../src/app/%28app%29/%28tabs%29/index.tsx#L15-L21)                                                                                           |
| Render components as `<X />`, keys from ids               | 🟡          | `{Index()}` and `key={index}` flagged twice, not fixed; gone in the FlashList rewrite                            |                                                                                                                                                                |

**Good arguments I made:** proposed with a reason both times (an `onPress` prop for the card; no tap on a failed image). Both lost on the spec, but I argued first, as planned after B2-03.

**Identified issues in this issue:** I-1 (`filter` on one object), I-2 (invented type, `failedToLoad` prop), I-3 (import after the move, error branch, `Pressable` placement), I-5 (`color="muted"`), I-8 (SearchBar TODO wording).

**Owed (🔴, I write these next time they come up):** none.

**Decisions (for the PR):**

- The hero is the FlashList's `ListHeaderComponent`, not a fixed block above the list. A fixed hero would take about 120px of a small screen for good. Inside the list it scrolls away and the feed gets the whole screen (Doc §7.3). In B3-04 the search bar pins as a sticky list item (Doc line 3550: "FlashList sticky or plain"). I said "obviously inside", but my reasons (overflow, "adaptive") were off. Claude gave the real ones.
- `ArtworkFeedCard` handles its own tap (`Pressable` + `router.push` inside the card), not an `onPress` prop. I leaned towards the prop. Claude's case: Doc §8.1 fixes the props as `artwork` only, with "tap outside the heart → Art View"; every use opens Art View, so a prop would repeat the same push; B3-03's double-tap must be coordinated with the single tap inside the card. I went with it.
- A card with a failed image stays tappable. I argued "if it doesn't load in the feed, why would it on press?". Claude's case: the ticket says "The card stays tappable" and Doc §9.1 only disables saving; Art View requests a different 1200px source, so it can still load; Art View also shows the details. I agreed.
- The component keeps the name `AdaptiveHero` (my code, and Doc §8.1 at documentation.md:415 already says `AdaptiveHero`); the ticket's `AdaptiveHeader` is out of date.
- A static `Heart` icon stays in the card as a design preview (no `onPress`, TODO for B3-03), my call.

**Before the PR:** the SearchBar TODO at [index.tsx:18](../src/app/%28app%29/%28tabs%29/index.tsx#L18) should read `// TODO: SearchBar (B3-04)`; header spacing is `py-4` (spec: 24 + 24 below the hero, my call to keep after testing). Outside this ticket: temporary artwork button in [saved.tsx:10](../src/app/%28app%29/%28tabs%29/saved.tsx#L10) and the B1-06 TEMP block in [profile.tsx:11](../src/app/%28app%29/%28tabs%29/profile.tsx#L11) are still there.

---

## B3-02 · Home Loading, Error & Empty States

Expected concepts: query status (`isPending`, `isError`), `Skeleton`, a reusable `EmptyState`, retry with `refetch`, infinite scroll (`onEndReached`, `fetchNextPage`), next-page error (`isFetchNextPageError`).
Seen: ghost Button variant (already built in B2-01), wrapper + `Omit<ComponentProps>`, lookup object, conditional rendering, icon as a `ReactNode` prop (🔴 owed).

| Concept                                                   | Confidence | Evidence                                                                                                         | Where                                                                                                                                                          |
| --------------------------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Wrapper over a library component (`Skeleton`)             | 🟡         | First draft was Button renamed (variants, spinner, `children`); trimmed it over three checks; forgot `className` once (I-6) | [skeleton/index.tsx](../src/shared/components/ui/skeleton/index.tsx)                                                                                            |
| Union prop + lookup → class (`radius`)                    | 🟢         | Wrote `radii[radius]` alone; missing default caused `tsc` "undefined as index type", fixed alone                  | [skeleton/index.tsx:19-24](../src/shared/components/ui/skeleton/index.tsx#L19-L24)                                                                             |
| `DimensionValue` for sizes that can be `"100%"`           | 🟡         | Type named in the hint; applied it                                                                               | [skeleton/index.tsx:8-9](../src/shared/components/ui/skeleton/index.tsx#L8-L9)                                                                                 |
| Lookup of small objects (`{ image, title, meta }`)        | 🟡         | First mapped variant → radius (I-2), then flattened it so `variant` was unused (I-6), then right; 196 instead of 236 (I-8) | [feed-card-skeleton.tsx:8-21](../src/features/artworks/components/feed-card-skeleton/feed-card-skeleton.tsx#L8-L21)                                            |
| Skeleton in the exact shape (bars inside line height)     | 🟡         | First draft was the real card emptied; bars as tall as their lines once                                          | [feed-card-skeleton.tsx](../src/features/artworks/components/feed-card-skeleton/feed-card-skeleton.tsx)                                                         |
| Icon as a `ReactNode` prop                                | 🟡         | Was 🔴 owed from B2-01; wrote it from the hint                                                                   | [empty-state.tsx:7,14](../src/shared/components/ui/empty-state/empty-state.tsx#L7)                                                                              |
| Optional action object `{ label, onPress }`               | 🟡         | Typed `string \| { onPress }` and patched it with `typeof` ternaries (I-1); fixed after the review                | [empty-state.tsx:8,21-25](../src/shared/components/ui/empty-state/empty-state.tsx#L8)                                                                           |
| Circular import through a barrel (`../button`)            | 🟡         | Imported `Button` from `@/shared/components` inside `ui/`; explained, fixed                                      | [empty-state.tsx:3](../src/shared/components/ui/empty-state/empty-state.tsx#L3)                                                                                 |
| Query status flags (`isPending`, `isError`, `refetch`)     | 🟡         | "All new to me"; wrote the destructure from the steps                                                            | [index.tsx:17-26](../src/app/%28app%29/%28tabs%29/index.tsx#L17-L26)                                                                                           |
| Picker function with early returns (`renderEmpty`)        | 🟡         | Claude wrote the loading branch; I wrote error and empty; first draft had Error/Retry copy and an action on the empty state (I-8) | [index.tsx:32-66](../src/app/%28app%29/%28tabs%29/index.tsx#L32-L66)                                                                                           |
| `ListEmptyComponent` / `ListFooterComponent`              | 🟡         | Wired both from the steps                                                                                        | [index.tsx](../src/app/%28app%29/%28tabs%29/index.tsx)                                                                                                         |
| `() => refetch()` instead of passing `refetch`            | 🟡         | Asked "kinda like this?"; right after the explanation (press event would become `refetch`'s options)            | [index.tsx:50](../src/app/%28app%29/%28tabs%29/index.tsx#L50)                                                                                                  |
| `refetch` after a first-load error goes back to `pending` | 🟡         | Asked "how does refetch work?"; explained (checked in query-core `fetchState`)                                   |                                                                                                                                                                |
| Screen-reader alert (`accessibilityRole`, `LiveRegion`)   | 🔴         | Claude gave the props; I picked `polite`, changed to `assertive` after the review                                | [index.tsx:43-46](../src/app/%28app%29/%28tabs%29/index.tsx#L43-L46)                                                                                           |
| Infinite scroll guard (`loadMore`)                        | 🔴         | Claude wrote it; asked "are these booleans or imported?"; then duplicated the guard in a ternary on `onEndReached` | [index.tsx:28-31](../src/app/%28app%29/%28tabs%29/index.tsx#L28-L31)                                                                                           |
| Footer picker (`renderFooter`) + `isFetchNextPageError`   | 🟡         | My idea to mirror `renderEmpty`; `&& null` made it never show; button first landed in the last `return` (I-3)    | [index.tsx:68-87](../src/app/%28app%29/%28tabs%29/index.tsx#L68-L87)                                                                                           |
| Extracting a shared helper (`mockPage`)                   | 🟡         | My idea; named it `useMockMode` (hook prefix), called it with `artistId.artistId` (I-7), dropped the result (I-6), `errorNext` returned empty instead of throwing (I-2) | [api.ts:22-42](../src/features/artworks/api.ts#L22-L42)                                                                                                        |

**Good arguments I made:** spotted the duplicated mock body and pulled it into one helper; built `renderFooter` the same way as `renderEmpty` instead of a nested ternary; left `searchAll` for B3-06 instead of growing the scope. On the list-vs-early-return question I proposed without a reason and switched after the challenge.

**Identified issues in this issue:** I-1 (action as `string \| object`), I-2 (lookup mapped to radius, `children` on a skeleton, `errorNext` returning empty), I-3 (retry button in the last `return`), I-6 (`variant` unused, `className` unused, duplicate `spinnerColor`, helper result dropped), I-7 (`artistId.artistId`), I-8 (Error / Retry, "Check again later.", "Could not load more", 196 vs 236).

**Paid off:** icon as a `ReactNode` prop (B2-01).

**Owed (🔴, I write these next time they come up):** the screen-reader alert props, the `loadMore` guard (Saved infinite scroll in B5-01).

**Decisions (for the PR):**

- The loading, error and empty states live inside the FlashList: `ListEmptyComponent` for the first load (skeletons / error / empty) and `ListFooterComponent` for the next page (spinner / "Couldn't load more."). An early return would hide the header (Doc §6.5: "Header and SearchBar shown normally") and, since `isError` is also true when page 2 fails, would wipe the loaded cards. I first said "replace the whole list"; switched after Claude's challenge.
- Page-2 failure is tested with a new mock mode `errorNext` that fails only pages after the first (Claude's recommendation; I didn't know how). Saved (B5-03) reuses it.
- `getArtistWorks` and `getMovementWorks` had the same mock body, so it moved into one private helper in `api.ts` (my idea). The `errorNext` check lives there, so both lists get it.
- HeroUI Native's `Skeleton` exists, so the shared `Skeleton` wraps it with `variant="pulse"` (Doc §8.1 "subtle pulse"; HeroUI's default is shimmer), a `default` fill, `width` / `height` as `DimensionValue`, and `radius` `"md" | "full"`.
- Folders follow the kebab-case convention: `ui/skeleton/`, `ui/empty-state/`, `features/artworks/components/feed-card-skeleton/` (the ticket says `ui/Skeleton`, `ui/EmptyState`).
- The ghost Button variant already matched the ticket from B2-01; no change.
- Infinite scroll: `onEndReachedThreshold={2}`, and `loadMore` fetches only if `hasNextPage && !isFetchingNextPage && !isFetchNextPageError`. Without the error check, scrolling near the end would retry on its own after a page-2 failure. Retry calls `fetchNextPage` (only the failed page), not `refetch`.
- The error EmptyState sits `mt-20` under the header (16 + 80 = 96 dp, UI §6.5) in a `View` with `accessibilityRole="alert"` and `accessibilityLiveRegion="assertive"`. The empty state isn't an alert and has no action.
- Docs: Doc §9.1 got the "Home / artist has no artworks" row; scripts-guide got the `errorNext` row and the "clear storage between modes" note (list queries are persisted).
- **Before the PR:** the footer copy at [index.tsx:79](../src/app/%28app%29/%28tabs%29/index.tsx#L79) must read "Couldn't load more."; offer to update the ticket's folder names.
- Tested on Android in every mode (`slow`, `error`, `empty`, `errorNext`, `ok` scrolled to the end): all pass.

---

## B3-03 · Saving Artworks from the Feed

Expected concepts: shared saved-ids store with subscribers, optimistic UI, double-tap gesture (Gesture Handler), a Reanimated scale bump, toast.
Seen: context (B1), `useState`, early-return picker (`renderEmpty`, B3-02), AsyncStorage + JSON (B1-06).

| Concept                                                   | Confidence | Evidence                                                                                                         | Where                                                                                                                                                          |
| --------------------------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Plain function params (not props), optional `?` last      | 🟡         | Asked "do I use props for this one?"; first signature took `typeof getMovementById` as a param (I-7)             | [resolve-movement-id.ts:8-11](../src/shared/utils/resolve-movement-id.ts#L8-L11)                                                                               |
| Union param + `in` narrowing                              | 🟡         | New; asked why not type it `ArtworkDetail` only; key typed `"movementId "` (singular, trailing space) once       | [resolve-movement-id.ts:12](../src/shared/utils/resolve-movement-id.ts#L12)                                                                                    |
| `.find` → first match in a list                           | 🟡         | Ran it on Zod's `array` (auto-import of my placeholder word), then tested against the context instead of "curated" | [resolve-movement-id.ts:13-15](../src/shared/utils/resolve-movement-id.ts#L13-L15)                                                                             |
| `Set.has(x)`                                              | 🟡         | Wrote `CURATED_MOVEMENT_IDS(id)` (I-5); fixed after the Set example                                               | [resolve-movement-id.ts:14](../src/shared/utils/resolve-movement-id.ts#L14)                                                                                    |
| "First match wins" chain of early returns                 | 🟡         | Variant of `renderEmpty`; step 2 landed inside the `in` block twice (I-3), `\|\| null` returned too early        | [resolve-movement-id.ts:12-29](../src/shared/utils/resolve-movement-id.ts#L12-L29)                                                                             |
| One id → call the lookup helper (not `.find`)             | 🟡         | `artwork.artistId.find(...)` on a single id (I-1); then dropped the `getArtistById` result (I-6); said the output was the artist id | [resolve-movement-id.ts:25-28](../src/shared/utils/resolve-movement-id.ts#L25-L28)                                                                             |
| `?.` gives `undefined`, not `null`                        | 🟡         | `return artist?.movementId` failed `tsc` (TS2322); fixed with `if (artist)` from the hint                         | [resolve-movement-id.ts:27](../src/shared/utils/resolve-movement-id.ts#L27)                                                                                    |
| `new Map<K, V>()`                                         | 🟢         | Wrote it alone, first try                                                                                        | [saved-store.ts:7](../src/shared/mocks/saved-store.ts#L7)                                                                                                      |
| Listeners: `subscribe` (returns unsubscribe) + `notify`   | 🟡         | New; typed it from the example almost verbatim, left the example's `count` in; "makes sense"                    | [saved-store.ts:9-18](../src/shared/mocks/saved-store.ts#L9-L18)                                                                                               |
| Immutable update: copy → edit → swap → notify             | 🔴         | Claude wrote `getSnapshot` + `addSaved`; I wrote `removeSaved` from it, first taking a whole `SavedArtwork` (I-7) | [saved-store.ts:20-38](../src/shared/mocks/saved-store.ts#L20-L38)                                                                                             |
| `.map` (transform each) vs `.find` (pick one)             | 🟡         | Reached for `saved.find(...)` on the Map; then wrote `.map` + `{ ...artwork, savedAt }` alone after the table    | [saved-store.ts:40-43](../src/shared/mocks/saved-store.ts#L40-L43)                                                                                             |
| One AsyncStorage key per kind of data                     | 🟡         | Copied `SESSION_KEY = "auth.session"` from auth (would overwrite the login session); renamed to `SAVED_KEY`      | [saved-store.ts:5](../src/shared/mocks/saved-store.ts#L5)                                                                                                      |

**Good arguments I made:** proposed the `Map` with an analogy ("like an address book"); my first reason ("we already have arrays") didn't hold, but the second round was right.

**Identified issues in this issue so far:** I-1 (`.find` on one `artistId`), I-2 (`SESSION_KEY` carried over from auth), I-3 (step 2 inside the `in` block, twice), I-5 (Zod `array` import, `CURATED_MOVEMENT_IDS(id)`, `artwork.movement`), I-6 (`getArtistById` result dropped), I-7 (`typeof getMovementById` params, `removeSaved(artwork)`), I-9 new (`artist` holding an id, `artwork` param holding an id, `remove` / `convert` as value names).

**Owed (🔴, I write these next time they come up):** `getSnapshot` + an immutable `add` (Claude's model).

**Where I stopped (2026-11-03):** `resolveMovementId` done and typechecks. `saved-store.ts` has the Map, listeners, `getSnapshot`, `addSaved` / `removeSaved` (async, `await persist()`), and `persist`. The stray `s` in HeartButton is gone. Still to do in the file: a blank line before `persist` (line 39). Next: `error` mode (optimistic update + revert on failure, `mockDelay` / `mockFail`), then `load()` (array → Map, `Timestamp.fromMillis`), then `useSavedIds` with `useSyncExternalStore`, then wiring `HeartButton`, the toast, `DoubleTapHeart`.

**Decisions (for the PR):**

- `savedAt` stays a Firebase `Timestamp` in the hook's output, matching `SavedArtworkSchema` and the B8 shape. The mock persists it as milliseconds (`Date.now()`) in AsyncStorage and rebuilds it with `Timestamp.fromMillis` on load, because a `Timestamp` doesn't survive `JSON.stringify` / `parse`. I proposed a day-month-year string; dropped it because Saved sorts by `savedAt` desc (Doc §5.5), and a date string ties every save of the same day and sorts days wrongly as text. Formatting is for display only.
- `resolveMovementId(artwork, contextMovementId?)` in `src/shared/utils/resolve-movement-id.ts` follows Doc §6.9 as a flat chain of early returns. Examples for the PR:

  ```
  detail, movementIds ["Q40415"], no context              → "Q40415"   (step 1: own curated movement)
  list item, context "Q37853"                             → "Q37853"   (step 2: Home movement)
  list item, artistId "Q296" (Monet), no context          → "Q40415"   (step 3: curated artist's movement)
  list item, artistId not in artists.ts, no context       → null       (step 4)
  ```
- The mock saved store holds a `Map<artworkId, SavedArtwork>` in memory: `has` / `get` / `delete` by id with no scanning, and `set` can't create duplicates. In AsyncStorage it is an array of full snapshots (`JSON.stringify` turns a `Map` into `"{}"`), rebuilt into a Map keyed by `artworkId` on load. I proposed the Map ("like an address book"); Claude supplied the storage conversion.
- Each store change builds a new Map and reassigns `saved` (so `saved` is `let`), because `useSyncExternalStore` compares snapshots with `===` and a mutated Map would not re-render.

---

# Future

Expected concepts are a forecast. **Seen** means it's already in this log, so I write it cold.

## B3-04 · Search Bar & Hero Collapse

Expected concepts: Reanimated scroll handler, shared values, interpolation, a pinned header with a shadow, `SearchBar` as a controlled input.
Seen: controlled input, compound components.

## B3-05 · Movement Mode & Movements Sheet

Expected concepts: bottom sheet, screen "mode" state, a removable `Chip`.

## B3-06 · Search Mode

Expected concepts: debouncing input, search queries, empty results, keyboard handling in lists.

## B3-07 · Home Mode Transitions & Back Rules

Expected concepts: `BackHandler`, back behavior that depends on state, focus effects.

## B4-01 · Art View: Top Bar, Image & Save

Expected concepts: dynamic routes and `useLocalSearchParams`, extracting a shared `ArtworkImage`, secondary Button variant with an icon.
Seen: Logo `topbar`, BackButton (B2-02), Button `icon` (🔴 owed).

## B4-02 · Art View: Details, Loading & Errors

Expected concepts: detail query, `DetailRow`, skeleton and error states for one item.

## B5-01 · Saved View: Masonry & Count

Expected concepts: `FlashList` masonry, a small `PageHero`, infinite paging, cache invalidation.

## B5-02 · Saved Search & Movement Filter

Expected concepts: filtering with search tokens, reusing SearchBar and MovementSheet.
Seen: search tokens util (B1).

## B5-03 · Saved Loading, Empty & Error States

Expected concepts: reuse of the B3-02 states.

## B6-01 · Profile View

Expected concepts: `Avatar`, `SettingsRow` with a destructive variant, signing out.
Seen: lookup-object variants.

## B6-02 · Change Password Sheet

Expected concepts: extracting a shared `AppSheet`, a form inside a sheet, reauthentication (mock), toast.
Seen: the whole Login form pipeline, `mapAuthError` (B2-03), Zod `when` on a refine (B2-02).
To do: add `when` to `ChangePasswordSchema`'s refines (same Zod 4 bug as B2-02).

## B6-03 · Delete Account Sheet

Expected concepts: destructive Button variant, "disabled until valid", a dangerous action flow.

## B6-04 · FE Review & Mock Smoke Test

Expected concepts: reviewing my own code against the spec, testing every mock mode.

## B7-01 to B7-06 · Wikidata

Expected concepts: `fetch` with timeouts (`AbortController`), SPARQL queries, parsing responses with Zod, real paging, cancelling stale searches, cache rules.
Seen: Zod schemas and parsers (B1), mock API shapes (B1).

## B8-01 to B8-07 · Firebase

Expected concepts: Firebase Auth (`onAuthStateChanged`), Firestore documents, `writeBatch`, `serverTimestamp`, query cursors, reauthentication, deleting a user, security rules and indexes.
Seen: auth context (B1), thrown error codes (B1), `mapAuthError` (B2-03).

## B9-01 to B9-06 · Polish & Release

Expected concepts: removing mocks and dead code, offline / slow edge cases, performance (`memo`, `useMemo`, `useCallback`, list tuning), accessibility (labels, roles, live regions, font scale), app icon and splash, EAS release builds.

## B10-01 to B10-15 · Component Refactors

Expected concepts: extracting reusable components (Form, Hero, SearchBar, BottomSheet, Toast, TopBar…), compound component APIs, an overlay host, an `ErrorBoundary`, navigation shell rules.
Seen: compound components, wrapper + `...rest`, lookup-object variants.
