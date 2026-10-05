# Firebase Guide (for Supabase users)

What we set up, what each piece does, and how it compares to Supabase.

---

## 1. Supabase → Firebase

| Supabase          | Firebase                | In one line                                      |
| ----------------- | ----------------------- | ------------------------------------------------ |
| Supabase Auth     | Firebase Authentication | Sign up, log in, sessions                        |
| Postgres          | Cloud Firestore         | NoSQL database: no tables, no SQL, no joins      |
| Table             | **Collection**          | e.g. `users`                                     |
| Row               | **Document**            | A JSON-like object with an ID                    |
| Child table       | **Subcollection**       | A collection _inside_ a document                 |
| RLS policies      | **Security Rules**      | `firestore.rules`                                |
| `auth.uid()`      | `request.auth.uid`      | The logged-in user's ID                          |
| SQL index         | **Index**               | Missing index = the query **fails** (not slower) |
| `supabase` client | `auth` + `db`           | From `@/shared/services/firebase`                |
| Supabase CLI      | `firebase-tools`        | `pnpm dlx firebase-tools <command>`              |

**No schema:** Firestore saves whatever you send. Zod is what keeps the data shape consistent.

---

## 2. Console setup

1. Create the project (`monetaur-mobile-app`).
2. **Authentication** → click **Get started** → Sign-in method → enable **Email/Password**.
   Skipping "Get started" causes `auth/configuration-not-found`.
3. **Firestore Database** → create in **production mode** (everything blocked until rules allow it).
4. **Project settings** → register a **Web** app (`</>`) → copy the config.
   It's a _Web_ app because we use the Firebase JS SDK, which works in Expo Go.

---

## 3. Files

| File                              | What it does                              | Committed? |
| --------------------------------- | ----------------------------------------- | ---------- |
| `.env`                            | Your real config values                   | **No**     |
| `.env.example`                    | Same keys, empty values (a template)      | Yes        |
| `src/shared/services/firebase.ts` | Connects the app, exports `auth` and `db` | Yes        |
| `.firebaserc`                     | Which Firebase project the CLI uses       | Yes        |
| `firebase.json`                   | Where the rules and indexes files are     | Yes        |
| `firestore.rules`                 | Who can read/write what                   | Yes        |
| `firestore.indexes.json`          | Composite indexes                         | Yes        |

### `.env`

- `EXPO_PUBLIC_` = Expo bakes the value into the app.
- So these values are **public**, like Supabase's `anon` key. The **rules** protect your data.
- Restart after changes: `pnpm exec expo start -c`.

### `firebase.ts`

| Line                                   | What it does                                                        |
| -------------------------------------- | ------------------------------------------------------------------- |
| `initializeApp({...})`                 | Connects to the project. Like `createClient(url, anonKey)`          |
| `initializeAuth(app, { persistence })` | Auth that saves the session in AsyncStorage (stay logged in)        |
| `require("firebase/auth") as {...}`    | Workaround: the function exists, but Firebase's types don't show it |
| `getFirestore(app)`                    | The database client (`db`)                                          |

---

## 4. Our data

```
users/{uid}                          ← one document per user (ID = auth uid)
  savedArtworks/{artworkId}          ← subcollection (ID = Wikidata QID)
```

In Supabase this would be a `saved_artworks` table with a `user_id` column. In Firestore the saved artworks live _inside_ the user.

---

## 5. Security Rules (like RLS)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {        // boilerplate

    match /users/{uid} {                          // users/<anything>, the ID is called uid
      allow read, write: if request.auth != null  // logged in
                         && request.auth.uid == uid;  // and it's YOUR document

      match /savedArtworks/{artworkId} {          // same rule for your saved artworks
        allow read, write: if request.auth != null && request.auth.uid == uid;
      }
    }
  }
}
```

Supabase equivalent:

```sql
create policy "own row" on users for all using (auth.uid() = id);
```

| Word           | Meaning                                   |
| -------------- | ----------------------------------------- |
| `match`        | Which documents the rule is for           |
| `{uid}`        | A variable: whatever ID is in that spot   |
| `read`         | Reading one document or running a query   |
| `write`        | Creating, updating, or deleting           |
| `request.auth` | The logged-in user (`null` if logged out) |

Test rules in the console: **Firestore → Rules → Rules Playground**.

---

## 6. Indexes

- **Single-field** indexes are automatic. Queries on one field just work.
- **Composite** indexes are needed when a query uses **several fields**. They go in `firestore.indexes.json`.

Ours (all on `savedArtworks`):

| Fields                                                    | For                              |
| --------------------------------------------------------- | -------------------------------- |
| `movementId` ASC, `savedAt` DESC                          | Filter by movement, newest first |
| `searchTokens` CONTAINS, `savedAt` DESC                   | Search, newest first             |
| `movementId` ASC, `searchTokens` CONTAINS, `savedAt` DESC | Movement + search, newest first  |

`CONTAINS` is for array fields searched with `array-contains`; `ASC`/`DESC` is for normal fields.

Forgot one? The error message has a link that creates it. Then copy it into the file.

---

## 7. CLI

```bash
pnpm dlx firebase-tools login               # once per computer
pnpm dlx firebase-tools init firestore      # once per project (already done)
pnpm dlx firebase-tools deploy --only firestore:rules,firestore:indexes
```

The files do **nothing** until deployed. Workflow: edit file → deploy. Don't edit rules in the console, or the file and the live rules drift apart.

---

## 8. The test we ran

```ts
const { user } = await createUserWithEmailAndPassword(
  auth,
  "test@test.com",
  "test1234",
);
await setDoc(doc(db, "users", user.uid), { test: true });
const snap = await getDoc(doc(db, "users", user.uid));
console.log(snap.data()); // { test: true }
```

| Supabase                                       | Firebase                                          |
| ---------------------------------------------- | ------------------------------------------------- |
| `auth.signUp({ email, password })`             | `createUserWithEmailAndPassword(auth, email, pw)` |
| `from("users").upsert({ id, ... })`            | `setDoc(doc(db, "users", id), data)`              |
| `from("users").select().eq("id", id).single()` | `getDoc(doc(db, "users", id))`                    |

### Errors we hit

| Error                          | Cause                                    |
| ------------------------------ | ---------------------------------------- |
| `auth/configuration-not-found` | Authentication "Get started" not clicked |
| `auth/operation-not-allowed`   | Email/Password not enabled               |
| `auth/email-already-in-use`    | That email is already registered         |
| `permission-denied`            | Rules blocked it (or not deployed)       |

---

## 9. Keep in mind

- **New collection?** Add rules for it, or it's blocked.
- **Register** must create the `users/{uid}` document after sign-up.
- **Delete account:** no cascade delete. Delete `savedArtworks` and `users/{uid}` first, then the auth user.
- **Stay on the free Spark plan** (no card = no surprise bills).
- **New computer:** copy `.env.example` → `.env`, fill it in, run `firebase-tools login`.
