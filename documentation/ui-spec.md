# Monetaur — UI Specification

Android app, designed at **360 × 800 dp**. A personal digital art gallery: users meet an Artist of the Day, browse artworks from Wikidata / Wikimedia Commons, filter by art movement, search, and save favorites.

This document describes every foundation token, component, tab and view in the Monetaur design canvas, in the state they are currently drawn.

> **Precedence.** Visual details: this document wins. Behavior, data and stack: `documentation.md` wins. Decisions that changed either document are logged in `decisions.md`.

---

## Contents

1. [Design principles](#1-design-principles)
2. [Foundations](#2-foundations)
3. [Navigation & app structure](#3-navigation--app-structure)
4. [Shared components](#4-shared-components)
5. [Onboarding views](#5-onboarding-views)
6. [Home tab](#6-home-tab)
7. [Art View (pushed screen)](#7-art-view-pushed-screen)
8. [Saved tab](#8-saved-tab)
9. [Profile tab](#9-profile-tab)
10. [Motion](#10-motion)
11. [Sample content](#11-sample-content)
12. [Notes & open items](#12-notes--open-items)

---

## 1. Design principles

- **The artwork is the hero; the UI stays quiet.** White surfaces, near-black type, nearly flat.
- **Never crop, border or shadow an image.** Artworks always show at their natural aspect ratio with 16 dp rounded corners.
- **Hierarchy comes from spacing, weight and size**, not from color or shadows.
- **One red accent, used sparingly**: primary buttons, the filled heart, and destructive actions only.
- **Pill-shaped controls** (buttons, search bar, chips, avatars).
- **Light theme only.**
- **Bottom sheets for all overlays.** No centered dialogs.

---

## 2. Foundations

### 2.1 Color tokens

| Token             | Value             | Used for                                                           |
| ----------------- | ----------------- | ------------------------------------------------------------------ |
| `background`      | `#FFFFFF`         | Screen background, sheets, tab bar, top bars                       |
| `surface`         | `#EFEFEF`         | Inputs, search bar, secondary buttons, skeletons                   |
| `surface-pressed` | `#E2E2E2`         | Pressed secondary button, sheet drag handle, hover on icon buttons |
| `border`          | `#E9E9E9`         | Hairline dividers between settings rows                            |
| `text-primary`    | `#111111`         | All primary text and icons, active tab, chips                      |
| `text-secondary`  | `#767676`         | Captions, helper text, inactive tabs, metadata (4.5:1 on white)    |
| `text-inverse`    | `#FFFFFF`         | Text on accent and on black (chip, toast)                          |
| `accent`          | `#E60023`         | Primary buttons, filled heart                                      |
| `accent-pressed`  | `#AD081B`         | Pressed primary / destructive button                               |
| `danger`          | `#E60023`         | Destructive button, error outline and text, "Delete account" row   |
| `toast`           | `#111111`         | Toast background                                                   |
| `sheet-backdrop`  | `rgba(0,0,0,0.4)` | Dimmed backdrop behind bottom sheets                               |

> **Code names.** The design canvas uses the names above. In code they map to HeroUI's vocabulary: `surface` → `default`, `surface-pressed` → `default-pressed`, `text-primary` → `foreground`, `text-secondary` → `muted`, `text-inverse` → `accent-foreground` (used as `bg-`, `text-` or `border-` classes). See `documentation.md` §4.2.

### 2.2 Typography

**UI font: Inter** (weights 400, 600, 700, 800).

| Style            | Size / line height | Weight        | Letter spacing                | Used for                                                                 |
| ---------------- | ------------------ | ------------- | ----------------------------- | ------------------------------------------------------------------------ |
| `display`        | 28 / 34            | ExtraBold 800 | −0.5                          | Screen titles ("Claude Monet", "Saved", username)                        |
| `title`          | 20 / 26            | Bold 700      | −0.3                          | Section titles, sheet titles, Art View artwork title, empty-state titles |
| `subtitle`       | 16 / 22            | SemiBold 600  | 0                             | Feed-card artwork title                                                  |
| `button`         | 16 / 20            | Bold 700      | 0                             | Button labels                                                            |
| `body`           | 14 / 20            | Regular 400   | 0                             | Body copy, input text, detail values, movement names                     |
| `body-strong`    | 14 / 20            | SemiBold 600  | 0                             | Artist name in Art View, artist rows, settings rows, selected movement   |
| `caption`        | 12 / 16            | Regular 400   | 0                             | "Artist · Year", helper text, date ranges, error text                    |
| `caption-strong` | 12 / 16            | SemiBold 600  | 0 (+0.6 for uppercase labels) | Input labels, detail-row labels, uppercase screen labels, masonry titles |

**Logo font: Instrument Serif, Italic.** Used only for the "Monetaur" logo, never for UI text.

| Placement                   | Size / line height           | Oversized "M"              |
| --------------------------- | ---------------------------- | -------------------------- |
| Login & Login-error screens | 48 / 52, letter spacing −0.6 | 58 sp, letter spacing −1.5 |
| Art View top bar            | 30 / 34, letter spacing −0.4 | 36 sp, letter spacing −1   |

### 2.3 Spacing

4 dp base unit.

| Rule                                       | Value |
| ------------------------------------------ | ----- |
| Screen side padding                        | 16 dp |
| Between blocks (header → search → content) | 24 dp |
| Between feed cards                         | 32 dp |
| Image → caption                            | 8 dp  |
| Masonry column gutter                      | 8 dp  |
| Masonry vertical gap between pins          | 16 dp |
| Between form fields                        | 16 dp |
| Label → input                              | 4 dp  |
| Input → helper/error text                  | 4 dp  |

### 2.4 Corner radii

| Radius               | Used for                                                            |
| -------------------- | ------------------------------------------------------------------- |
| 8 dp                 | Thumbnails                                                          |
| 16 dp                | Artwork images, inputs, skeleton image blocks                       |
| 24 dp                | Bottom-sheet top corners                                            |
| Full (pill / circle) | Buttons, search bar, chips, avatars, portraits, icon buttons, toast |

### 2.5 Elevation

Flat by default. The **only** shadow is `0 2px 8px rgba(0,0,0,0.12)`, used for:

- Toasts
- The collapsed (sticky) search bar on Home

### 2.6 Icons

[Lucide](https://lucide.dev), stroke width 2, round caps and joins.

| Size  | Used for                                                                  |
| ----- | ------------------------------------------------------------------------- |
| 24 dp | Tab bar, feed-card heart, back arrow                                      |
| 20 dp | Inside inputs and the search bar, settings rows, button icons, check mark |
| 16 dp | Remove "×" inside the movement chip                                       |
| 48 dp | Empty and error states                                                    |

Icons in use: `House`, `Heart`, `Layers`, `Search`, `X`, `ChevronLeft`, `ChevronRight`, `Eye`, `EyeOff`, `Check`, `KeyRound`, `LogOut`, `Trash2`, `SearchX`, `CloudOff`, `LoaderCircle`.

### 2.7 Screen frame & safe areas

| Area                                       | Height                      |
| ------------------------------------------ | --------------------------- |
| Android status bar (top inset, left white) | 24 dp                       |
| Content area (tab screens)                 | 696 dp (from y=24 to y=720) |
| Bottom tab bar                             | 56 dp (y=720–776)           |
| Android gesture-navigation inset (bottom)  | 24 dp                       |

On pushed screens (Art View) and onboarding screens there is no tab bar; the content runs down to the 24 dp bottom inset.

---

## 3. Navigation & app structure

### 3.1 Bottom tab bar

- **Height:** 56 dp, white, **no border, no shadow**. Sits directly above the 24 dp gesture inset.
- **Three equal-width, icon-only tabs:**
  1. **Home**: `House` icon, 24 dp
  2. **Saved**: `Heart` icon, 24 dp
  3. **Profile**: the user's avatar, 28 dp circle
- **Active tab:** filled black icon (`#111111`). The filled House shows its door cut-out in white. The active avatar gets a **2 dp black ring with a 2 dp white gap** (outline-offset).
- **Inactive tab:** gray (`#767676`) outline icon. The avatar always shows in color, without the ring.
- **No labels.** Each tab has an accessibility label ("Home", "Saved", "Profile").
- **Hidden** on Art View and on the onboarding screens. Under a bottom sheet it stays visible but dimmed by the backdrop.

### 3.2 No global top bar

Tab screens have no app bar. Each tab starts with its own page header. The only top bar in the app is the one on **Art View**.

### 3.3 Screen map & flows

```
Login ──(Sign up)──▶ Register ──(back / Log in)──▶ Login
  │                       │
  └──(Log in)──┐          └──(Create account)──┐
               ▼                               ▼
        ┌──────────────── Tab shell ────────────────┐
        │  Home  │  Saved  │  Profile                │
        └────────────────────────────────────────────┘

Home
 ├─ Layers icon ─────────▶ Art movements sheet ─(pick)─▶ Home · Movement mode
 ├─ type 2+ chars ───────▶ Home · Search mode ─(no hits)─▶ Search · No results
 ├─ tap artwork ─────────▶ Art View (pushed, tab bar hidden)
 └─ double-tap artwork ──▶ heart burst + "Saved to your gallery" toast

Saved
 └─ tap pin ─────────────▶ Art View

Profile
 ├─ Change password ─────▶ Change password sheet
 ├─ Log out ─────────────▶ Login
 └─ Delete account ──────▶ Delete account sheet ─(confirm)─▶ Login
```

---

## 4. Shared components

### 4.1 Button

Pill-shaped, **48 dp tall**, label in `button` style (16/20 Bold), icon + label gap 8 dp, horizontal padding 20 dp. **Full width** in forms and on Art View.

| Variant         | Background        | Label | Pressed                   | Used in                                                  |
| --------------- | ----------------- | ----- | ------------------------- | -------------------------------------------------------- |
| **Primary**     | `accent` #E60023  | white | `accent-pressed` #AD081B  | Log in, Create account, Save (Art View), Update password |
| **Secondary**   | `surface` #EFEFEF | black | `surface-pressed` #E2E2E2 | Saved (Art View)                                         |
| **Destructive** | `danger` #E60023  | white | #AD081B                   | Delete account (sheet)                                   |
| **Ghost**       | transparent       | black | `surface` fill            | Try again, Clear search, Explore artworks, Cancel        |

**States**

- **Disabled:** 40% opacity on the whole button, not tappable.
- **Loading:** a 20 dp `LoaderCircle` spinner, rotating continuously (0.8 s per turn), replaces the label. The button keeps its width. (Implemented with the HeroUI `Spinner`; the difference is negligible.)
- **With icon:** a 20 dp icon sits before the label (the heart on Save / Saved).

### 4.2 Text input

- **Label** above the field, `caption-strong`, 4 dp gap.
- **Field:** 48 dp tall, `surface` fill, **16 dp radius, no border**, 16 dp left padding. Text in `body`; placeholder in `text-secondary`.
- **Optional trailing icon button:** 44 dp touch target with a 20 dp gray `Eye` icon to show the password, or a black `EyeOff` when the password is shown.
- **Helper text** (optional): `caption`, gray, 4 dp below the field.

| State   | Visual                                                                                              |
| ------- | --------------------------------------------------------------------------------------------------- |
| Default | Gray fill, no outline                                                                               |
| Focused | **2 dp black inner outline**                                                                        |
| Error   | **2 dp red inner outline**, plus a red `caption` message below the field (replaces the helper text) |
| Filled  | Text in `text-primary`                                                                              |

### 4.3 SearchBar

A **48 dp pill** with `surface` fill and 2 dp inner padding. From left to right:

1. **Layers button**: 44 dp touch target, 20 dp `Layers` icon. Opens the **Art movements sheet**. Label: "Filter by art movement".
2. **Movement chip** (optional). See 4.4.
3. **Text input**: fills the remaining width, `body` text, ends in an ellipsis if too long.
4. **Trailing button**: 44 dp touch target, 20 dp icon. Shows **Search** while the field is empty and becomes **X** (clear search) once there is text.

**Placeholders**

- Home: "Search artworks, artists, movements" (shortened so it does not truncate at 360 dp).
- Home keeps the same placeholder in every mode, including Movement mode (movement and search are mutually exclusive).
- Saved: "Search your saved artworks".

**Variants**

- **Default:** inside the page flow, below the header.
- **Collapsed / sticky:** once the header scrolls off, the bar pins to the top of the content area inside a white 64 dp strip (8 dp vertical padding). The strip carries the elevation shadow. This is one of only two shadowed elements in the app.

### 4.4 Movement chip

- Sits **inside the SearchBar**, between the Layers button and the text input.
- **32 dp pill**, `text-primary` (#111) fill, white `caption-strong` label, 12 dp left padding.
- Ends in a 24 dp circular remove button holding a 16 dp white `X`. Tapping it clears the filter and returns Home to Artist of the Day mode.

### 4.5 Artwork image

- **Natural aspect ratio**, never cropped, letterboxed or bordered, and no shadow.
- **16 dp corner radius.**
- Width fills its container: 328 dp in the feed, 360 dp in Art View, 160 dp in a masonry column.
- **Height = width ÷ aspect ratio.** In the app the ratio comes from the image's `onLoad` event (a 4:5 placeholder shows until then); saved artworks store `imageWidth` and `imageHeight`, so the masonry never shifts.

### 4.6 ArtworkFeedCard

Single-column, Instagram-style feed item.

- **Image:** full width (328 dp), see 4.5. Tapping it opens Art View.
- **Caption row:** 8 dp below the image, laid out horizontally.
  - **Left, flexible:** artwork title in `subtitle`, **max 2 lines** with ellipsis. Below it (2 dp gap), "Artist · Year" in `caption`, gray.
  - **Right:** a **44 dp heart button** with a 24 dp heart icon, nudged 10 dp right so the icon lines up with the screen padding.
- **Heart states:** outline black = not saved; **filled red `#E60023`** = saved. Tapping toggles the saved state.
- **Double-tap on the image:** saves the artwork, plays the **heart burst** (4.7) and shows the toast.
- **Spacing:** 32 dp between consecutive cards.

### 4.7 Heart burst

- A **96 dp solid white heart**, centered over the double-tapped image. Not interactive.
- Animation: see [Motion](#10-motion).

### 4.8 MasonryPin

Pinterest-style tile, used only in the Saved masonry grid.

- **Image:** column width (160 dp), natural ratio, 16 dp radius.
- **Caption:** 8 dp below the image. Title in `caption-strong`, then artist in `caption` gray. Each is **one line** with ellipsis.
- Tapping it opens Art View.

### 4.9 ArtistResultRow

- **64 dp tall** row.
- **48 dp round portrait** on the left, then a 12 dp gap.
- Name in `body-strong`. Below it, "1853–1890 · Painter" in `caption` gray (lifespan · occupation).
- The whole row is tappable.

### 4.10 SettingsRow

- **56 dp tall**, 16 dp side padding.
- 20 dp icon on the left, 16 dp gap, label in `body-strong` filling the width, then a 20 dp gray `ChevronRight`.
- **Hairline divider** (1 dp `#E9E9E9`) **between** rows only, inset 52 dp from the left so it lines up with the label.
- **Destructive variant:** icon and label in `danger` red, **no chevron**.
- Pressed state: `surface` fill.

### 4.11 DetailRow

- Label in `caption-strong` gray (e.g. "Movement").
- Value below it in `body`, 2 dp gap.
- 16 dp between consecutive rows.

### 4.12 Page header

Used at the top of Home (all modes) and Saved.

- 16 dp top and side padding, 4 dp between lines.
- **Optional uppercase label:** `caption-strong`, gray, +0.6 letter spacing ("ARTIST OF THE DAY", "MOVEMENT", "SEARCH").
- **Title:** `display`.
- **Optional sub-line:** `body`, gray ("1840–1926 · Impressionism", "24 artworks").

### 4.13 EmptyState

Used for empty and error states. Centered, 32 dp side padding, 8 dp between elements.

1. **48 dp gray icon**
2. **Title** in `title` (8 dp extra above it)
3. **Helper text** in `body` gray
4. **Optional ghost button** (8 dp extra above it)

### 4.14 Toast

- **Black pill** (`#111111`), white `body-strong` text, 12 × 20 dp padding, horizontally centered, single line.
- Carries the elevation shadow.
- **Position:** 16 dp above the tab bar (bottom 96 dp) on tab screens, or 40 dp from the bottom on Art View.
- Announced to screen readers as a status message.
- Copy in use: **"Saved to your gallery"**.

### 4.15 Bottom sheet

- White, **24 dp top-corner radius**, 16 dp side padding, 8 dp top padding, 32–40 dp bottom padding (clears the gesture inset).
- **Drag handle:** 32 × 4 dp pill in `surface-pressed`, centered, 12–16 dp above the content.
- **Backdrop:** `rgba(0,0,0,0.4)` over the whole screen, including the status bar and tab bar. Tapping it or swiping the sheet down dismisses the sheet.
- Height fits the content. Used for **all** overlays, never centered dialogs.

### 4.16 Skeletons

- `surface` (#EFEFEF) blocks in the **exact shape** of the real component they replace:
  - Image blocks: 16 dp radius, at a realistic height.
  - Text lines: pill bars, inset vertically so each bar sits inside its real line height (e.g. a 14 dp bar inside a 20 dp line).
  - The heart: a 24 dp circle.
- The screen gets `aria-busy` while loading.
- Static gray in the design; a subtle shimmer is optional.

### 4.17 Avatar

- Generated with DiceBear (the design uses a drawn stand-in on a light blue `#B6E3F4` background).
- Always a full circle.
- Sizes: **28 dp** in the tab bar, **96 dp** on Profile.

### 4.18 Logo ("Monetaur" wordmark)

- Instrument Serif Italic in `text-primary`, with an oversized "M" (sizes in 2.2).
- **Login / Login error:** centered above the tagline.
- **Art View top bar:** centered horizontally and vertically in the 56 dp bar.

### 4.19 Art View top bar

- **56 dp** white bar directly below the status bar. No shadow, no border.
- **Left:** a 44 dp back button with a 24 dp black `ChevronLeft`, with 6 dp edge padding so the icon sits about 16 dp from the screen edge. Pressed state: gray circle.
- **Center:** the 30 sp logo, absolutely centered so it stays centered regardless of the back button.
- The image starts **below** the bar; the back button never overlays the artwork.

---

## 5. Onboarding views

No tab bar. Content runs from the status bar to the gesture inset.

### 5.1 Login — `Main.dc.html`

Content is **vertically centered**, with 16 dp side padding.

1. **Logo**: "Monetaur", 48 sp Instrument Serif Italic, centered.
2. **Tagline**: "Your personal art gallery", `body` gray, 4 dp below.
3. _(32 dp)_
4. **Email** input, placeholder "you@example.com".
5. _(16 dp)_
6. **Password** input, placeholder "Your password", with an eye toggle.
7. _(24 dp)_
8. **"Log in"**: primary button, full width → Home.
9. _(24 dp)_
10. "Don't have an account? **Sign up**", centered `body`. "Sign up" is bold and links to Register.

### 5.2 Login · inline error — `LoginError.dc.html`

Same layout as Login, with filled fields:

- Email: "claude@giverny.fr".
- Password: filled (masked), with a **red 2 dp outline**.
- Below the password field: **"Email or password is incorrect."** in red `caption`, linked to the field for screen readers.
- The error clears as soon as the user edits either field.

### 5.3 Register — `Register.dc.html`

Top-aligned, 16 dp side padding.

1. **Back chevron**: 44 dp button with a 24 dp `ChevronLeft`, aligned to the left edge → Login.
2. **"Create your account"**: `display`, 8 dp below.
3. _(24 dp)_ Fields, 16 dp apart:
   - **Username**: shown **focused** (black outline) with "claude.monet" typed. Helper: "3–20 characters: letters, numbers, _ and .".
   - **Email**: placeholder "you@example.com".
   - **Password**: eye toggle, placeholder "Create a password". Helper: "At least 8 characters".
   - **Confirm password**: eye toggle, placeholder "Repeat your password".
4. _(24 dp)_ **"Create account"**: primary button, full width → Home.
5. _(24 dp)_ "Already have an account? **Log in**" → Login.

Validation errors use the input error state (red outline and red caption replacing the helper).

---

## 6. Home tab

The tab bar is visible with **Home** active. A single scrolling column.

### 6.1 Home · Artist of the Day (default) — `Home.dc.html`

1. **Page header**
   - Label: "ARTIST OF THE DAY"
   - Title: "Claude Monet"
   - Sub-line: "1840–1926 · Impressionism"
2. _(24 dp)_ **SearchBar** (default; Layers → movements sheet; Search icon)
3. _(24 dp)_ **Feed** of ArtworkFeedCards by the artist of the day, 32 dp apart:
   - _Impression, Sunrise_, Claude Monet · 1872 (landscape, 328 × 250), not saved
   - _Woman with a Parasol – Madame Monet and Her Son_, Claude Monet · 1875 (portrait, 328 × 405), **saved** (red heart); the title wraps to 2 lines
4. The feed scrolls under the tab bar. It loads more pages as the user nears the end (infinite scroll).

### 6.2 Home · Scrolled, sticky search — `HomeScrolled.dc.html`

- The header has scrolled away; only the **SearchBar stays pinned** at the top of the content area, in its white strip **with the shadow**.
- The feed continues below: the bottom of _Woman with a Parasol_, then _Water Lilies_ (1906, 328 × 309), then _The Magpie_ (1869, 328 × 225).
- Scrolling back up past the header removes the shadow and un-pins the bar.

### 6.3 Home · Double-tap to save — `HomeSaved.dc.html`

- Scrolled state (sticky search pinned).
- _Water Lilies_ card: a **white heart burst** centered on the image, and the card's heart button switches to **filled red**.
- **Toast** "Saved to your gallery" floats 16 dp above the tab bar.

### 6.4 Home · Loading — `HomeLoading.dc.html`

- **Header skeleton:** three bars standing in for the label (112 dp), the name (208 dp, display height) and the sub-line (156 dp).
- **SearchBar:** fully interactive while content loads.
- **Two feed-card skeletons:**
  - Image block 328 × 252, then a caption with a title bar (196 dp) and a meta bar (124 dp), plus a 24 dp circle for the heart.
  - Image block 328 × 380, then a caption with bars of 236 dp and 112 dp, plus the heart circle.

### 6.5 Home · Error — `HomeError.dc.html`

- Header and SearchBar shown normally (the Artist of the Day loaded; the artworks failed).
- **EmptyState** 96 dp below the search bar:
  - Icon: `CloudOff`, 48 dp gray
  - Title: **"Couldn't load artworks"**
  - Helper: "Check your connection and try again."
  - Ghost button: **"Try again"** → returns to the loading state
- Announced to screen readers as an alert.

### 6.6 Home · Movement mode — `HomeMovement.dc.html`

Entered by picking a movement in the Art movements sheet.

1. **Page header**
   - Label: "MOVEMENT"
   - Title: "Baroque"
   - Sub-line: "c. 1600–1750"
2. **SearchBar** with a **"Baroque" chip** (black pill with ×) and the default placeholder. Movement and search are mutually exclusive: typing removes the chip and starts a search, and picking a movement clears the search text. Tapping × on the chip returns to Artist of the Day mode.
3. **Feed** of artworks from that movement:
   - _The Calling of Saint Matthew_, Caravaggio · 1600 (328 × 311)
   - _Girl with a Pearl Earring_, Johannes Vermeer · c. 1665 (328 × 374)

### 6.7 Art movements sheet — `MovementsSheet.dc.html`

Opened by the **Layers** button in any SearchBar. Shown here over Movement mode with a dimmed backdrop.

- **Drag handle**
- **Header row** (44 dp): **"Art movements"** in `title` on the left; a **"Clear"** text button (14 Bold) on the right that removes the filter → Artist of the Day mode.
- **List**: 12 movements in **chronological order**, each a **52 dp row**: name in `body` (fills the width), approximate date range in `caption` gray, then a 20 dp slot for the check mark.

| #   | Movement           | Dates     |
| --- | ------------------ | --------- |
| 1   | Renaissance        | 1400–1600 |
| 2   | Mannerism          | 1520–1600 |
| 3   | **Baroque** ✓      | 1600–1750 |
| 4   | Rococo             | 1730–1780 |
| 5   | Neoclassicism      | 1760–1850 |
| 6   | Romanticism        | 1800–1850 |
| 7   | Realism            | 1840–1880 |
| 8   | Impressionism      | 1860–1890 |
| 9   | Post-Impressionism | 1886–1905 |
| 10  | Symbolism          | 1880–1910 |
| 11  | Art Nouveau        | 1890–1910 |
| 12  | Cubism             | 1907–1922 |

- **Selected row:** the name switches to `body-strong`, and a 20 dp black **`Check`** appears at the right.
- Tapping a row selects it, closes the sheet and switches Home to Movement mode.
- The sheet is about 728 dp tall, so its top sits about 72 dp from the top of the screen.

### 6.8 Home · Search mode — `HomeSearch.dc.html`

Entered by typing 2 or more characters in the SearchBar (live, debounced 350 ms; no submit).

1. **Page header**
   - Label: "SEARCH"
   - Title: "Results for ‘van’"
2. **SearchBar** showing "van", with the trailing **X** to clear → Artist of the Day mode.
3. **"Artists"** section (`title`), with ArtistResultRows:
   - Vincent van Gogh: 1853–1890 · Painter
   - Anthony van Dyck: 1599–1641 · Painter
   - Jan van Eyck: c. 1390–1441 · Painter
4. _(24 dp)_ **"Artworks"** section (`title`), with ArtworkFeedCards:
   - _The Starry Night_, Vincent van Gogh · 1889 (328 × 262)
5. If a search matches no artists, the "Artists" section is left out.

### 6.9 Search · No results — `SearchEmpty.dc.html`

- Page header: "SEARCH" / "Results for ‘blue horses’". The long title wraps to two lines.
- SearchBar showing "blue horses", with the X.
- **EmptyState** 88 dp below the search bar:
  - Icon: `SearchX`, 48 dp gray
  - Title: **"No artworks found"**
  - Helper: "Try another artist, title or art movement."
  - Ghost button: **"Clear search"** → Artist of the Day mode

---

## 7. Art View (pushed screen)

Pushed over the tab shell from any artwork (feed card, masonry pin, search result). **The tab bar is hidden.**

### 7.1 Layout

1. **Top bar**, 56 dp (see 4.19): back chevron on the left, centered "Monetaur" logo. Back returns to the previous screen.
2. **Artwork image**: full width (**360 dp**), natural ratio, 16 dp radius, directly below the top bar.
3. _(16 dp, then 16 dp side padding for the rest of the screen)_
4. **Save / Saved button**: full width, 48 dp.
5. _(24 dp)_ **Title block**
   - Artwork title in `title`; wraps as needed, no line limit
   - Artist in `body-strong`
   - Year in `body` gray
6. _(24 dp)_ **Detail rows**, 16 dp apart: **Movement**, **Genre**, **Material**, **Held at**.
7. The whole screen scrolls vertically. Tall portrait images push the details below the fold.

### 7.2 Art View · Not saved — `ArtView.dc.html`

- Artwork: _The Starry Night_ (360 × 288).
- Button: **Primary "Save"** with an outline heart icon.
- Title "The Starry Night" · artist "Vincent van Gogh" · year "1889".
- Details:
  - Movement: Post-Impressionism
  - Genre: Landscape painting
  - Material: Oil on canvas
  - Held at: Museum of Modern Art, New York

### 7.3 Art View · Saved + toast — `ArtViewSaved.dc.html`

- Artwork: _Woman with a Parasol_ (portrait, 360 × 444).
- Button: **Secondary "Saved"** with a **filled red heart**. Tapping it un-saves, and the button returns to Primary "Save".
- Title "Woman with a Parasol – Madame Monet and Her Son" (2 lines) · "Claude Monet" · "1875".
- Details:
  - Movement: Impressionism
  - Genre: Genre painting
  - Material: Oil on canvas
  - Held at: National Gallery of Art, Washington
- **Toast** "Saved to your gallery", 40 dp from the bottom.

### 7.4 Art View · Loading details — `ArtViewLoading.dc.html`

The image, title, artist, year and Save button are already known from the list item, so they show immediately. Only the **detail rows** wait on the second Wikidata query.

- **4 DetailRow skeletons**: each a label bar (48–64 dp × 12) above a value bar (104–212 dp × 14), spaced like the real rows.

---

## 8. Saved tab

The tab bar is visible with **Saved** active (filled black heart).

### 8.1 Saved · Masonry — `Saved.dc.html`

1. **Page header**
   - Title: "Saved"
   - Sub-line: "24 artworks" (live count)
2. _(24 dp)_ **SearchBar**, placeholder "Search your saved artworks". The Layers button filters saved items by movement.
3. _(24 dp)_ **Masonry grid**: **2 columns of 160 dp**, 8 dp gutter, 16 dp between pins in each column. Pins are placed in the shorter column (standard masonry).

| Left column                                               | Right column                                    |
| --------------------------------------------------------- | ----------------------------------------------- |
| _The Starry Night_, Vincent van Gogh (160 × 128)          | _Sunflowers_, Vincent van Gogh (160 × 203)      |
| _Girl with a Pearl Earring_, Johannes Vermeer (160 × 182) | _Impression, Sunrise_, Claude Monet (160 × 122) |
| _The Thinker_, Auguste Rodin (160 × 213)                  | _The Kiss_, Auguste Rodin (160 × 213)           |
| _Water Lilies_, Claude Monet (160 × 151)                  | _The Milkmaid_, Johannes Vermeer (160 × 178)    |

Tapping a pin opens Art View in the Saved state.

### 8.2 Saved · Loading — `SavedLoading.dc.html`

- Title "Saved" is real; the count is a 92 dp skeleton bar.
- SearchBar shown.
- **6 masonry skeletons** with varied heights, 3 per column:
  - Left column: 200, 136 and 232 dp
  - Right column: 148, 240 and 168 dp
  - Each has two caption bars (title about 96–128 dp, artist about 68–88 dp).

### 8.3 Saved · Empty — `SavedEmpty.dc.html`

- Page header: "Saved" / "0 artworks".
- **No SearchBar** (there is nothing to search).
- **EmptyState**, vertically centered in the remaining space:
  - Icon: `Heart`, 48 dp gray (outline)
  - Title: **"Your gallery is empty"**
  - Helper: "Tap the heart on any artwork to save it here."
  - Ghost button: **"Explore artworks"** → Home

---

## 9. Profile tab

The tab bar is visible with **Profile** active (avatar with a 2 dp black ring).

### 9.1 Profile — `Profile.dc.html`

1. **Profile header**: centered, 40 dp from the top.
   - **96 dp avatar**
   - _(16 dp)_ Username **"claude.monet"** in `display`
   - _(4 dp)_ Email **"claude@giverny.fr"** in `body` gray
2. _(32 dp)_ **Settings group** (full-width rows, no card):
   - **Change password** (`KeyRound`) → Change password sheet
   - _hairline divider_
   - **Log out** (`LogOut`) → Login
3. _(24 dp)_ **Separate destructive row:**
   - **Delete account** (`Trash2`), red icon and label, no chevron → Delete account sheet

### 9.2 Change password sheet — `ChangePassword.dc.html`

Over Profile with a dimmed backdrop.

- Drag handle
- **"Change password"** in `title`
- _(24 dp)_ Fields, 16 dp apart, each with an eye toggle:
  - **Current password**: filled (masked)
  - **New password**: shown **focused**, with the password visible (`EyeOff` toggle). Helper: "At least 8 characters".
  - **Confirm new password**: placeholder "Repeat the new password"
- _(24 dp)_ **"Update password"**: primary, full width. On success the sheet closes and a toast confirms the change.
- Errors (wrong current password, mismatch, too short) use the input error state on the relevant field.

### 9.3 Delete account sheet — `DeleteAccount.dc.html`

Over Profile with a dimmed backdrop. Treated as an alert dialog for screen readers.

- Drag handle
- **"Delete your account?"** in `title`, **red**
- _(8 dp)_ Warning in `body`: "This permanently deletes your account and all your saved artworks. This cannot be undone."
- _(24 dp)_ **Password** field with an eye toggle, placeholder "Enter your password to confirm"
- _(24 dp)_ Button stack, 8 dp apart:
  - **"Delete account"**: destructive (red), full width. Disabled until a password is entered; shows the loading spinner while deleting → Login.
  - **"Cancel"**: ghost, full width → closes the sheet

---

## 10. Motion

| Interaction                | Behavior                                                                                                                                                     |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Double-tap heart burst** | White heart scales 0 → 1.2 → 1 over about 250 ms (ease-out), holds briefly, fades out by about 600 ms. The card's heart button fills red at the same moment. |
| **Toast**                  | Slides up 16 dp and fades in (about 200 ms), stays for 3 s, then fades out.                                                                                  |
| **Sticky search**          | Pins when the header scrolls past; the shadow appears only while pinned.                                                                                     |
| **Bottom sheet**           | Slides up from the bottom while the backdrop fades in to 40%. Dismissed by swipe-down, tapping the backdrop or the system back gesture.                      |
| **Art View**               | Standard Android push transition; back gesture or chevron pops it.                                                                                           |
| **Button loading**         | Spinner rotates continuously at 0.8 s per turn.                                                                                                              |
| **Skeletons**              | Static `surface` fill; an optional subtle shimmer.                                                                                                           |

---

## 11. Sample content

All sample artworks are public-domain works on Wikimedia Commons. Image heights in the design come from each work's real aspect ratio.

| Artwork                                         | Artist           | Year    | Approx. ratio (w:h) |
| ----------------------------------------------- | ---------------- | ------- | ------------------- |
| Impression, Sunrise                             | Claude Monet     | 1872    | 1.31 (landscape)    |
| Woman with a Parasol – Madame Monet and Her Son | Claude Monet     | 1875    | 0.81 (portrait)     |
| Water Lilies                                    | Claude Monet     | 1906    | 1.06                |
| The Magpie                                      | Claude Monet     | 1869    | 1.46 (landscape)    |
| The Starry Night                                | Vincent van Gogh | 1889    | 1.25 (landscape)    |
| Sunflowers                                      | Vincent van Gogh | 1888    | 0.79 (portrait)     |
| Girl with a Pearl Earring                       | Johannes Vermeer | c. 1665 | 0.88 (portrait)     |
| The Milkmaid                                    | Johannes Vermeer | c. 1658 | 0.90 (portrait)     |
| The Calling of Saint Matthew                    | Caravaggio       | 1600    | 1.06                |
| The Thinker (photo of sculpture)                | Auguste Rodin    | 1904    | 0.75 (portrait)     |
| The Kiss (photo of sculpture)                   | Auguste Rodin    | 1882    | 0.75 (portrait)     |

> The "c." prefixes on years above are illustrative. Wikidata's simple dates lose precision, so v1 shows plain years (1665, not c. 1665).

Sample user: username **claude.monet**, email **claude@giverny.fr**.

---

## 12. Notes & open items

- **Image placeholders:** the canvas uses palette-matched color fills at each painting's real ratio, because Wikimedia was unreachable when the design was made. Swap in the Commons thumbnails 1:1 with no cropping.
- **Avatar:** a drawn stand-in for the DiceBear-generated avatar.
- **Home search placeholder:** shortened to "Search artworks, artists, movements" so it does not truncate at 360 dp.
- **Change from the original brief:** the Art View back button is no longer a floating 40 dp circle with a shadow over the image. It now lives in a 56 dp top bar together with the logo, so the shadow is used only by toasts and the sticky search bar.
- **Second typeface:** Instrument Serif Italic is used **only** for the "Monetaur" logo. All UI text remains Inter.
- **Components board:** the canvas also has a "Components" artboard showing the color swatches, all button variants and states, input states, SearchBar variants, the feed card with both heart states, tab bar states, the toast, the row components and the skeletons.
- **Changes after the first export (2026-10-05):** the Movement header sub-line no longer shows a region; Movement mode keeps the default placeholder and the chip is removed when the user types; Home search is live instead of submit-based. The design canvas needs the same three tweaks.
