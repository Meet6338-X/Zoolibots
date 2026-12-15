# Lint fix: BLOCKED, no edits made

Status: BLOCKED. No file under `src`, `test`, `package.json`, or config was changed. The checks below were not run because the fix was not made.

## Why

The lint-diagnosis said the stray `\` characters replace quote or backtick delimiters. The sibling files show that is only partly true. In the SQL lines, `\` replaces a SQL placeholder, not a delimiter. Restoring the quote alone would leave the query broken at runtime. The brief says to stop when a fix changes runtime behavior or the intended string is unclear.

## Evidence

- `src/actions/get-animal-by-id.ts:2`: `'SELECT * FROM animals WHERE id = \', [id]` has a placeholder slot and a closing quote. The `[id]` argument suggests `$1`, but the text does not say so. Restoring `'` gives `WHERE id = ` with no placeholder, which fails at runtime.
- `src/actions/search-animals.ts:3-4`: `\SELECT ... ILIKE \ OR name ILIKE \\` and `[\%\\%]`. The intended template literal, the placeholder, and the `%` wrapping are all unclear.
- `src/security/csp.ts:1-8`: the three CSP values are multi-line. Whether they were template literals or joined strings changes the header value at runtime.
- `src/utils/tracking.ts:2`: `console.log(\Tracking \ (\)\);` is a delimiter-only fix, but the intended format string is not certain (`Tracking ${animalId} (${species})` is a guess).

## Same pattern outside the brief (not edited)

These lines are in valid single-quoted strings, so the parser accepts them and oxlint does not flag them. They still have a stray `\` where a placeholder should be:

- `src/actions/delete-animal.ts:3`: `'DELETE FROM animals WHERE id = \ RETURNING *'`
- `src/actions/update-animal-status.ts:3`: `'UPDATE animals SET status = \, updated_at = CURRENT_TIMESTAMP WHERE id = \ RETURNING *'`
- `src/utils/animal-existence-check.ts:2`: `'SELECT EXISTS(SELECT 1 FROM animals WHERE id = \)'`

These are likely runtime bugs in the same corruption.

## Needed to proceed

1. The intended SQL placeholder style, for example `$1`, and the intended search wildcard handling.
2. The intended CSP values, and whether they are one-line strings or template literals.
3. The intended `tracking.ts` log format.
4. Whether `delete-animal.ts`, `update-animal-status.ts` and `animal-existence-check.ts` are in scope.

## Update: fixed (approved option 1)

Edited only the 7 files the brief named, using `sql` tagged-template placeholders (`${value}`) as in `src/credits/ledger.ts`. Each edited file imports `db` from `../db/client`, and the queries call `db()` to get `sql`. Rows come back as the tag's result, not `result.rows`.

Commands, run from `C:\Users\meetc\Projects\Zoolibots`:

- `bun test`: exit 0. 22 pass, 0 fail, 88 expect() calls, 5 files.
- `bun run lint`: exit 0. No error-level lines. 36 rule-tagged warning lines (the diagnosis recorded 40 warnings before this change).
- `bun run typecheck`: exit 0 (`tsc --noEmit`).
- `bun run build`: exit 0. `dist/index.js` 29.29 KB, `dist/cli/index.js` 22.90 KB.

Notes:

- `src/security/csp.ts` values keep the multi-line form, so each value contains newlines. Nothing imports these constants today. Do not send them as HTTP header values without joining them into one line.
- `src/utils/animal-existence-check.ts` returns `row.exists`, matching the old `result.rows[0].exists`.
