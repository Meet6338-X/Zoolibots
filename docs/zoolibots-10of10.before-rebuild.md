# zoolibots-10of10

## Items 5 and 6

Reviewer: worker-4. Edits limited to README.md and .env.example. No commit, push, deploy, or email.

### Item 5: "What a run costs" lists all 22 actions

No edit needed. The five rows the brief names were already in the table.

Count check, run against the repo (cost table in README.md vs. `actions/**/ACTION.md` frontmatter):

```
actions on disk: 22 | table rows for actions: 22
missing from table: none
in table, not on disk: none
cost mismatches: none
```

Rows confirmed: competitor-brief 4, sms-alerts 4, rank-tracking 4, review-monitoring 6, tender-alerts 6. Each matches its ACTION.md.

### Item 6: placeholder database credentials

Changed:
- README.md:254: `DATABASE_URL=postgres://<user>:<password>@localhost:5433/zoolibots`, with a comment that the password must be changed.
- .env.example:9: same placeholder and note.

Grep after the change:

```
no matches in README.md or .env.example for zoolibots:zoolibots
README.md:254:DATABASE_URL=postgres://<user>:<password>@localhost:5433/zoolibots
.env.example:9:DATABASE_URL=postgres://<user>:<password>@localhost:5433/zoolibots
```

### Verification

`bun test`:

```
12 pass
0 fail
69 expect() calls
Ran 12 tests across 2 files.
```

`bun run build`: exit 0. `index.js 28.74 KB (entry point)`, `index.js 22.90 KB (entry point)`.

Note: no docs test exists, so the count check above was run by hand.

## Item 3: dev seed guarded

Change: `src/db/setup.ts` seeds only when `--dev-seed` is passed, or when `NODE_ENV` is unset or `development`. When the seed is requested and `DATABASE_URL` host is not `localhost`, `127.0.0.1`, `::1` or `[::1]`, the script prints a warning and exits 1 before migrations or any write. The dev API key is printed only on the seed path, as before.

Assumption: the non-local refusal applies to the seed. Migrations still run on any database when no seed is requested.

Test: `test/dev-seed.test.ts` (2 tests). Both run `src/db/setup.ts` as a subprocess against `db.example.com` and expect a non-zero exit, the warning text, and no API key in stdout.

`bun test test/dev-seed.test.ts`: exit 0.
```
bun test v1.4.5 (a7733435c)

 2 pass
 0 fail
 7 expect() calls
Ran 2 tests across 1 file. [445.00ms]
```

## Item 7: @types/bun pinned

Version chosen: `1.4.5`. It matches the Bun 1.4.5 runtime (`bun --version`) and the version already resolved in `bun.lock` (`"@types/bun@1.4.5"`). `package.json` changed from `"latest"` to `"1.4.5"`.

`bun install`: exit 0.
```
bun install v1.4.5 (a7733435c)
Saved lockfile

Checked 114 installs across 112 packages (no changes) [868.00ms]
```

`bun test` (full suite): exit 0.
```
bun test v1.4.5 (a7733435c)

 14 pass
 0 fail
 76 expect() calls
Ran 14 tests across 3 files. [1186.00ms]
```

`bun run build`: exit 0.
```
Bundled 16 modules in 37ms
  index.js  28.74 KB  (entry point)
Bundled 8 modules in 36ms
  index.js  22.90 KB  (entry point)
```

## Notes on this file

- Before the Items 5 and 6 section was written, this file already existed. worker-4 overwrote it with `cat >` instead of appending. The earlier content is not in git (the file is untracked), and no copy exists in the factory folders. The manager and task-manager-1 should restore it from their own copy. Items 5 and 6 text is below, appended after the restore.

## Item 9: runtime docs

Changed README.md only, in "Quickstart > Prerequisites". The Node row now covers production (the published bin and `node dist/index.js`). The Bun row covers development and tests. A script-to-runtime table was added below the prerequisites table. The table rows match package.json:

```
start    -> node src/index.ts        (Node 24)
cli      -> node src/cli/index.ts    (Node 24)
dev      -> bun --watch src/index.ts (Bun)
build    -> bun build ...            (Bun)
test     -> bun test                 (Bun)
typecheck-> tsc --noEmit             (TypeScript)
db:setup -> bun src/db/setup.ts      (Bun)
```

package.json and the engines line were not changed.

## Item 2: admin key placeholder

Source: `docs/zoolibots-improvements.md` item 2. Worker-1 re-appended this section after another worker overwrote the file.

Change:
- `src/credits/auth.ts`: new `usableAdminKey(value)`. Returns null for unset, empty, whitespace-only, or `change-me` (trimmed). Returns the trimmed key otherwise.
- `src/app.ts`: `requireAdmin` uses `usableAdminKey(process.env.ADMIN_KEY)`. An unusable key returns the existing `503 admin_key_not_configured`.
- `src/index.ts`: at startup, after `loadEnv()`, logs a warning when the key is unusable. The key value is never logged.
- `test/admin-key.test.ts`: 5 tests for the gate and for the 503 response.

Interpretation: the server still boots, so `/health` and the public catalog keep working. The refusal is the startup gate plus the 503 on admin routes.

Verification:

```
$ bun test
bun test v1.4.5 (a7733435c)

 12 pass
 0 fail
 69 expect() calls
Ran 12 tests across 2 files. [1244.00ms]
exit 0

$ bun run build
Bundled 16 modules in 76ms
  index.js  28.74 KB  (entry point)
Bundled 8 modules in 52ms
  index.js  22.90 KB  (entry point)
exit 0
```

Side effect: `bun run build` rewrote `dist/`.
