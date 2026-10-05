# Setup History

Packages, config files, and commands in the order they were added. Package manager: **pnpm**. Native packages go through `pnpm exec expo install` (SDK 57 versions); JS-only packages through `pnpm add`.

---

## 1. Husky

```bash
pnpm add -D husky
pnpm exec husky init
```

- `package.json` → `"prepare": "husky"`
- `.husky/` → hook files

## 2. lint-staged, Prettier, ESLint

```bash
pnpm add -D lint-staged prettier eslint-config-prettier
pnpm exec expo install eslint@^9 eslint-config-expo -- -D
```

**`package.json`**

```json
"lint-staged": {
  "*.{js,jsx,ts,tsx}": ["eslint --fix", "prettier --write"],
  "*.{json,css,md}": "prettier --write"
}
```

**`eslint.config.js`**

```js
// https://docs.expo.dev/guides/using-eslint/
const prettierConfig = require("eslint-config-prettier");
const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");

module.exports = defineConfig([
  expoConfig,
  prettierConfig,
  {
    ignores: ["dist/*"],
  },
]);
```

**`.prettierignore`**

```
# Ignore artifacts:
build
coverage
pnpm-lock.yaml
node_modules
assets
.claude
src/uniwind-types.d.ts
```

## 3. commitlint

```bash
pnpm add -D @commitlint/cli @commitlint/config-conventional
```

**`commitlint.config.js`**

```js
module.exports = {
  extends: ["@commitlint/config-conventional"],
};
```

**`.husky/commit-msg`**

```sh
pnpm exec commitlint --edit "$1"
```

## 4. Project version check

**`scripts/check-project-versions.js`**

```js
// Fails if package.json and app.json versions differ.
const pkg = require("../package.json");
const app = require("../app.json");

if (pkg.version !== app.expo.version) {
  console.error(
    `Version mismatch: package.json is ${pkg.version}, app.json is ${app.expo.version}`,
  );
  process.exit(1);
}
```

**`.husky/pre-commit`**

```sh
pnpm exec lint-staged

printf '\033[93m❯\033[0m Checking project versions...'

if OUTPUT=$(node ./scripts/check-project-versions.js 2>&1); then
  printf '\r\033[32m✔\033[0m Checking project versions... \033[K\n'
else
  printf '\r\033[31m✖\033[0m Checking project versions... \033[K\n'
  printf '%s\n' "$OUTPUT"
  exit 1
fi
```

## 5. Template reset

```bash
pnpm reset-project
```

- `package.json` → removed the `"reset-project"` script

## 6. Folder structure

```
src/
  app/
    _layout.tsx
    (auth)/   _layout.tsx, login.tsx, register.tsx
    (app)/    _layout.tsx
      (tabs)/ _layout.tsx, index.tsx, saved.tsx, profile.tsx
      artwork/[id].tsx
  features/   auth/ home/ artworks/ saved/ profile/
  shared/
    components/ hooks/ schemas/ types/ utils/
    data/       artists.ts, movements.ts
    services/   firebase.ts, wikidata.ts, query-client.ts
  global.css
```

- Root and group layouts → `<Stack />`
- `(tabs)/_layout.tsx` → `<Tabs />`
- Empty folders → `.gitkeep`

## 7. Uniwind

```bash
pnpm add uniwind tailwindcss
```

**`metro.config.js`**

```js
const { getDefaultConfig } = require("expo/metro-config");
const { withUniwindConfig } = require("uniwind/metro");

const config = getDefaultConfig(__dirname);

module.exports = withUniwindConfig(config, {
  cssEntryFile: "./src/global.css",
  dtsFile: "./src/uniwind-types.d.ts",
});
```

```bash
pnpm exec expo start -c   # generates src/uniwind-types.d.ts
```

## 8. HeroUI Native

```bash
pnpm add heroui-native tailwind-variants tailwind-merge @gorhom/bottom-sheet
pnpm exec expo install react-native-svg expo-blur
```

Already installed with Expo: `react-native-reanimated`, `react-native-worklets`, `react-native-gesture-handler`, `react-native-safe-area-context`, `react-native-screens`.

**`src/global.css`**

```css
@import "tailwindcss";
@import "uniwind";
@import "heroui-native/styles";
@source "../node_modules/heroui-native/lib";
```

## 9. Inter + Lucide

```bash
pnpm exec expo install @expo-google-fonts/inter lucide-react-native
```

## 10. TanStack Query, TanStack Form, Zod, FlashList, AsyncStorage

```bash
pnpm add @tanstack/react-query @tanstack/react-form zod
pnpm add @tanstack/react-query-persist-client @tanstack/query-async-storage-persister
pnpm exec expo install @react-native-async-storage/async-storage @shopify/flash-list
```

**`src/shared/services/query-client.ts`**

```ts
import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient();
```

## 11. Root layout

**`src/app/_layout.tsx`** (current version, including the font and light-mode changes from §13–14)

```tsx
import { queryClient } from "@/shared/services/query-client";
import {
  Inter_400Regular,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
  useFonts,
} from "@expo-google-fonts/inter";
import { QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { HeroUINativeProvider } from "heroui-native";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Uniwind } from "uniwind";
import "../global.css";
Uniwind.setTheme("light");

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded] = useFonts({
    Inter_400Regular,
    Inter_800ExtraBold,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  useEffect(() => {
    if (loaded) SplashScreen.hideAsync();
  }, [loaded]);

  if (!loaded) return null;
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <HeroUINativeProvider>
        <QueryClientProvider client={queryClient}>
          <Stack />
        </QueryClientProvider>
      </HeroUINativeProvider>
    </GestureHandlerRootView>
  );
}
```

## 12. Firebase

**Firebase console** (project `monetaur-mobile-app`)

- Authentication → **Get started** → Sign-in method → enable **Email/Password**
- Firestore Database → create in **production mode** (region `eur3`)
- Project settings → register a **Web** app (`</>`) → copy the config

```bash
pnpm exec expo install firebase
```

**`.gitignore`** → add:

```
.env
```

**`.env`** (not committed) / **`.env.example`** (committed, same keys with empty values)

```
EXPO_PUBLIC_FIREBASE_API_KEY=...
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=...
EXPO_PUBLIC_FIREBASE_PROJECT_ID=...
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=...
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
EXPO_PUBLIC_FIREBASE_APP_ID=...
```

**`src/shared/services/firebase.ts`**

```ts
import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import { initializeAuth, type Persistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const app = initializeApp({
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
});
// The React Native build of firebase/auth exports this at runtime,
// but the package's TypeScript types come from the web build.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { getReactNativePersistence } = require("firebase/auth") as {
  getReactNativePersistence: (storage: typeof AsyncStorage) => Persistence;
};
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
export const db = getFirestore(app);
```

**Firebase CLI**

```bash
pnpm dlx firebase-tools login
pnpm dlx firebase-tools init firestore   # creates the 4 files below
```

- `.firebaserc` → links the project (`"default": "monetaur-mobile-app"`)
- `firebase.json` → points to the rules and indexes files

**`firestore.rules`**

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;

      match /savedArtworks/{artworkId} {
        allow read, write: if request.auth != null && request.auth.uid == uid;
      }
    }
  }
}
```

**`firestore.indexes.json`** (3 composite indexes on `savedArtworks`)

| Fields                                                    |
| --------------------------------------------------------- |
| `movementId` ASC, `savedAt` DESC                          |
| `searchTokens` CONTAINS, `savedAt` DESC                   |
| `movementId` ASC, `searchTokens` CONTAINS, `savedAt` DESC |

```bash
pnpm dlx firebase-tools deploy --only firestore:rules,firestore:indexes
```

## 13. Theme tokens

Full explanation: [theming-guide.md](theming-guide.md).

**`src/theme.css`** (new): tokens from documentation.md §4

- `@layer theme` → `@variant light`: overrides HeroUI's colors (`background`, `foreground`, `muted`, `default`, `accent`, `danger`, `border`, …)
- `@theme`: extra colors (`default-pressed`, `accent-pressed`, `toast`, `scrim`), radii (`sm` 8, `md` 16, `lg` 24), fonts (`font-regular` … `font-extrabold`), `shadow-floating`
- `@utility`: typography classes `typo-display` … `typo-caption-strong`

**`src/global.css`**: import the tokens after HeroUI so they win:

```css
@import "tailwindcss";
@import "uniwind";
@import "heroui-native/styles";
@import "./theme.css";
@source "../node_modules/heroui-native/lib";
```

**`src/app/_layout.tsx`**: load the weights the tokens use (400, 600, 700, 800):

- added `Inter_800ExtraBold`, removed `Inter_500Medium`

## 14. Light mode only

**`app.json`**

```json
"userInterfaceStyle": "light"
```

**`src/app/_layout.tsx`** (outside the component)

```tsx
import { Uniwind } from "uniwind";

Uniwind.setTheme("light");
```

## 15. UI components folder

```
src/shared/components/ui/
  index.ts      ← barrel: re-exports our own components
```

- HeroUI components are imported directly from `heroui-native`.
- Our own reusable components go in `ui/` and are exported from `index.ts`.

## 16. pnpm scripts

Full explanation: [scripts-guide.md](scripts-guide.md).

**`package.json`**

```json
"scripts": {
  "start": "expo start",
  "start:clean": "expo start --clear",
  "android": "expo start --android",
  "build:android": "expo export -p android",
  "typecheck": "tsc --noEmit",
  "lint": "expo lint --max-warnings 0",
  "lint:fix": "expo lint --fix",
  "format": "prettier --write .",
  "check-format": "prettier --check .",
  "check": "pnpm typecheck && pnpm lint && pnpm check-format",
  "doctor": "pnpm dlx expo-doctor",
  "deps:check": "expo install --check",
  "deps:fix": "expo install --fix",
  "deploy:rules": "pnpm dlx firebase-tools deploy --only firestore:rules",
  "deploy:indexes": "pnpm dlx firebase-tools deploy --only firestore:indexes",
  "deploy:firestore": "pnpm dlx firebase-tools deploy --only firestore:rules,firestore:indexes",
  "prepare": "husky"
}
```

Removed: `ios` and `web` (Android only).

## Checks

```bash
pnpm check        # typecheck + lint + formatting
pnpm deps:check   # SDK version match
pnpm doctor       # project health
```
