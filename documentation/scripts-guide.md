# Scripts Guide

All scripts live in `package.json` under `"scripts"`. Run any of them with `pnpm <name>`.

## How scripts work

- Tools installed in the project work directly inside scripts (`tsc`, not `pnpm exec tsc`).
- `&&` runs commands in order and stops at the first failure.
- Extra arguments pass through: `pnpm start --tunnel` runs `expo start --tunnel`.
- `group:action` names keep related scripts together (`deploy:rules`, `deploy:indexes`).

## Development

| Script               | Runs                     | Use it                                                                     |
| -------------------- | ------------------------ | -------------------------------------------------------------------------- |
| `pnpm start`         | `expo start`             | Start the dev server                                                       |
| `pnpm start:clean`   | `expo start --clear`     | After changing `.env`, CSS, or `metro.config.js`, or when things act weird |
| `pnpm android`       | `expo start --android`   | Start and open on the Android emulator/device                              |
| `pnpm build:android` | `expo export -p android` | Bundle like a release would, to catch build errors (not an APK)            |

## Mocks

Until the backend batches, `src/features/*/api.ts` returns fixtures from `src/shared/mocks/`. Set `EXPO_PUBLIC_MOCK_MODE` in `.env` to test each screen state:

| Value          | Behavior                                 |
| -------------- | ---------------------------------------- |
| `ok` (default) | Fixtures after 400–800 ms                |
| `slow`         | Fixtures after 3 s (loading states)      |
| `error`        | Every call fails (error states)          |
| `empty`        | Lists return no items (empty states)     |
| `errorNext`    | Page 1 loads, later pages fail (next-page error) |
| `errorSave`    | Everything loads; saving and unsaving fail (heart reverts, "Couldn't update. Try again.") |

Clear the app's storage between modes: list queries are persisted, so old cards would hide the loading, error and empty states. Exception: to test a failing unsave, save a few artworks in `ok` first, then switch to `errorSave` without clearing storage (saves are stored per user in AsyncStorage).

Restart with `pnpm start:clean` after changing it.

## Code quality

| Script              | Runs                            | Use it                                  |
| ------------------- | ------------------------------- | --------------------------------------- |
| `pnpm typecheck`    | `tsc --noEmit`                  | Check for type errors                   |
| `pnpm lint`         | `expo lint --max-warnings 0`    | Lint (warnings count as failures)       |
| `pnpm lint:fix`     | `expo lint --fix`               | Auto-fix what ESLint can                |
| `pnpm format`       | `prettier --write .`            | Format every file                       |
| `pnpm check-format` | `prettier --check .`            | Check formatting without changing files |
| `pnpm check`        | typecheck + lint + check-format | **Before every commit**                 |

## Dependencies

| Script            | Runs                   | Use it                                             |
| ----------------- | ---------------------- | -------------------------------------------------- |
| `pnpm doctor`     | `pnpm dlx expo-doctor` | After installing packages, to check project health |
| `pnpm deps:check` | `expo install --check` | Check native packages match Expo SDK 57            |
| `pnpm deps:fix`   | `expo install --fix`   | Fix the versions `deps:check` complains about      |

## Firebase

| Script                  | Deploys                  | Use it                    |
| ----------------------- | ------------------------ | ------------------------- |
| `pnpm deploy:rules`     | `firestore.rules`        | After editing the rules   |
| `pnpm deploy:indexes`   | `firestore.indexes.json` | After editing the indexes |
| `pnpm deploy:firestore` | Both                     | When you changed both     |

Needs `pnpm dlx firebase-tools login` once per computer.

## Automatic

| Script    | Runs    | When                                                      |
| --------- | ------- | --------------------------------------------------------- |
| `prepare` | `husky` | Automatically after `pnpm install`; sets up the git hooks |

## Daily workflow

```bash
pnpm start          # develop
pnpm check          # before committing
git commit -m "feat: ..."
```
