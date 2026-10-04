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

**`src/app/_layout.tsx`**

```tsx
import { queryClient } from "@/shared/services/query-client";
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";
import { QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { HeroUINativeProvider } from "heroui-native";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import "../global.css";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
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

## Checks

```bash
pnpm exec expo install --check   # SDK version match
pnpm exec tsc --noEmit           # typecheck
pnpm exec expo lint              # lint
pnpm dlx expo-doctor             # project health
```
