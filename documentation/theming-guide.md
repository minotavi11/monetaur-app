# Theming Guide

How the design tokens in this project work, the CSS syntax behind them, and how to use them in components.

---

## 1. What is a theme token?

A **token** is a named design value.

| Instead of writing... | You write... |
| --------------------- | ------------ |
| `#E60023`             | `bg-accent`  |
| `#767676`             | `text-muted` |
| `16px` corners        | `rounded-md` |
| Inter Bold, 20px      | `typo-title` |

Why bother?

- **Consistency**: every button uses the exact same red.
- **One place to change**: edit the value once, the whole app updates.
- **Readable code**: `bg-accent` says _what it is_, not just what color it is.

---

## 2. Where the files are

```
src/
  global.css    ← entry file (Metro loads this, imported in _layout.tsx)
  theme.css     ← our tokens (imported by global.css)
```

**`src/global.css`**

```css
@import "tailwindcss"; /* Tailwind's classes */
@import "uniwind"; /* makes them work in React Native */
@import "heroui-native/styles"; /* HeroUI's default theme */
@import "./theme.css"; /* OUR tokens (last, so they win) */

@source "../node_modules/heroui-native/lib"; /* scan HeroUI for classes it uses */
```

**Order matters.** Later imports override earlier ones. `theme.css` comes after HeroUI so our colors replace HeroUI's.

---

## 3. The syntax

`theme.css` uses three building blocks.

### 3.1 `@layer theme` + `@variant light`: change HeroUI's colors

```css
@layer theme {
  :root {
    @variant light {
      --accent: #e60023;
      --foreground: #111111;
    }
  }
}
```

- `--accent` is a **CSS variable** (a named value).
- HeroUI already uses these names inside its components. By giving them new values, **HeroUI's buttons, inputs, and sheets automatically use our palette**.
- `@variant light` means "these values are for the light theme".

### 3.2 `@theme`: create new classes

Anything in `@theme` becomes a class. The **prefix** of the variable decides what kind of class:

| You write in `@theme`             | You get the classes                      |
| --------------------------------- | ---------------------------------------- |
| `--color-toast: #111111;`         | `bg-toast`, `text-toast`, `border-toast` |
| `--radius-md: 16px;`              | `rounded-md`                             |
| `--font-bold: "Inter_700Bold";`   | `font-bold`                              |
| `--shadow-floating: 0 2px 8px …;` | `shadow-floating`                        |

So `--color-` = colors, `--radius-` = corners, `--font-` = fonts, `--shadow-` = shadows.

### 3.3 `@utility`: make your own class

```css
@utility typo-title {
  font-size: 20px;
  line-height: 26px;
  letter-spacing: -0.3px;
  font-family: "Inter_700Bold";
}
```

This creates a class called `typo-title` that sets **several styles at once**. We use it for typography, so one class gives you the size, line height, spacing, and font together.

---

## 4. Our tokens

### Colors

| Class (`bg-` / `text-` / `border-`) | Value                 | Use                                    |
| ----------------------------------- | --------------------- | -------------------------------------- |
| `background`                        | `#FFFFFF`             | Screens, tab bar, sheets               |
| `foreground`                        | `#111111`             | Titles, body text, active icons        |
| `muted`                             | `#767676`             | Captions, placeholders, inactive icons |
| `default`                           | `#EFEFEF`             | Search bar, inputs, secondary buttons  |
| `default-pressed`                   | `#E2E2E2`             | Pressed state of `default` elements    |
| `border`                            | `#E9E9E9`             | Dividers between settings rows         |
| `accent`                            | `#E60023`             | Primary buttons, filled ♥              |
| `accent-foreground`                 | `#FFFFFF`             | Text on red buttons                    |
| `accent-pressed`                    | `#AD081B`             | Pressed primary button                 |
| `danger`                            | `#E60023`             | Delete account, form errors            |
| `toast`                             | `#111111`             | Toast background                       |
| `backdrop`                          | `rgba(0, 0, 0, 0.4)`  | Behind bottom sheets                   |
| `scrim`                             | `rgba(0, 0, 0, 0.25)` | Behind the double-tap heart            |

Doc name → class name: `text-primary` → `text-foreground`, `text-secondary` → `text-muted`, `surface` → `bg-default`. We use HeroUI's names so its components pick up the colors.

### Corners

| Class          | Size | Use                          |
| -------------- | ---- | ---------------------------- |
| `rounded-sm`   | 8    | Small thumbnails             |
| `rounded-md`   | 16   | Artwork images, inputs       |
| `rounded-lg`   | 24   | Bottom sheet top corners     |
| `rounded-full` | pill | Buttons, search bar, avatars |

### Typography

| Class                 | Size / Line | Font            | Use                                    |
| --------------------- | ----------- | --------------- | -------------------------------------- |
| `typo-display`        | 28 / 34     | Inter ExtraBold | Artist of the Day, screen titles       |
| `typo-title`          | 20 / 26     | Inter Bold      | Artwork title                          |
| `typo-subtitle`       | 16 / 22     | Inter SemiBold  | Card titles, section headers           |
| `typo-button`         | 16 / 20     | Inter Bold      | Button labels                          |
| `typo-body`           | 14 / 20     | Inter Regular   | Normal text                            |
| `typo-body-strong`    | 14 / 20     | Inter SemiBold  | Artist name, picker rows               |
| `typo-caption`        | 12 / 16     | Inter Regular   | "Artist · Year", helper and error text |
| `typo-caption-strong` | 12 / 16     | Inter SemiBold  | Labels, masonry titles                 |

### Spacing

Nothing to configure. Tailwind's scale is already 4px-based: `p-1` = 4px, `p-2` = 8px, `p-4` = 16px, `gap-6` = 24px, `mb-8` = 32px.

### Shadow

`shadow-floating`: only for the floating back button, toasts, and the sticky header. Nothing else gets a shadow.

---

## 5. Using tokens in components

```tsx
<View className="flex-1 bg-background px-4">
  <Text className="typo-display text-foreground">Claude Monet</Text>
  <Text className="typo-caption text-muted">1840 – 1926</Text>
</View>
```

Rule of thumb: **a `typo-*` class for the size and font, a `text-*` class for the color.**

Icons (Lucide) take a color value, not a class. Use the hex for now, or later make a small helper so icons use tokens too.

---

## 6. Fonts

On Android, every weight is a **separate font** (`Inter_700Bold` is a different file from `Inter_400Regular`). So `fontWeight: "bold"` does nothing with a custom font. That's why the tokens set `font-family` instead.

Every font used in `theme.css` must be loaded in `src/app/_layout.tsx`:

```tsx
import {
  Inter_400Regular,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
  useFonts,
} from "@expo-google-fonts/inter";

const [loaded] = useFonts({
  Inter_400Regular,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
});
```

**Imported AND listed in `useFonts`**, or you get `Property 'Inter_800ExtraBold' doesn't exist`.

---

## 7. Light mode only

HeroUI ships a dark theme, and Uniwind follows the phone's setting by default. To always stay light:

**`app.json`**

```json
"userInterfaceStyle": "light"
```

**`src/app/_layout.tsx`** (outside the component)

```tsx
import { Uniwind } from "uniwind";

Uniwind.setTheme("light");
```

---

## 8. Good practices

- **Never write raw hex codes in components.** If you need a new color, add a token to `theme.css` first.
- **Name tokens by role** (`accent`, `muted`, `danger`), not by color (`red`, `gray`).
- **Reuse HeroUI's names** when one fits, so its components match automatically.
- **Keep the set small.** If two tokens have the same value and the same job, merge them.

---

## 9. Troubleshooting

| Problem                                     | Fix                                                                               |
| ------------------------------------------- | --------------------------------------------------------------------------------- |
| Changed `theme.css` but nothing changed     | Restart with `pnpm exec expo start -c`                                            |
| "Unknown at rule @theme" warning in VS Code | Harmless. Install the **Tailwind CSS IntelliSense** extension                     |
| A class does nothing                        | Check the spelling, and that the token exists in `theme.css`                      |
| Text shows the default font                 | The font isn't imported and listed in `useFonts`                                  |
| `font-bold` isn't Inter Bold                | Name clash with Tailwind's weight class. Rename the token, e.g. `font-inter-bold` |
| HeroUI component ignores your `className`   | `style` and animated styles beat `className`. Check the component's docs          |
