# Lint diagnosis: 9 oxlint errors

Verdict: real source errors. Every flagged line has literal backslashes where string delimiters belong. No config or parser problem.

## Commands

- `bun run lint`: exit 1, 9 errors (log: scratchpad `diag/lint.log`).
- `bun run typecheck`: exit 0. `tsconfig.json` does not include these four files, so `tsc` does not see the error.
- `bun build --no-bundle <file>` on each file: exit 1 with the same syntax errors. Bun's parser confirms them independently of oxlint.

## Per-file

| File:line | Bytes on line | Parser error |
|---|---|---|
| `src/actions/get-animal-by-id.ts:2` | `db.query('SELECT * FROM animals WHERE id = \', [id]);` | Unterminated string literal at col 33. The closing `'` is escaped as `\'`. |
| `src/utils/tracking.ts:2` | `console.log(\Tracking \ (\)\);` | Unexpected escape sequence. The quote delimiters are `\`, not `"` or `'`. Errors at cols 15 and 26 (lint). |
| `src/actions/search-animals.ts:3` | `\SELECT * FROM animals WHERE species ILIKE \ OR name ILIKE \\,` | Unexpected escape sequence at col 5. Delimiters are `\`. Errors at col 6 (lint). |
| `src/security/csp.ts:1` | `export const ZOOLIBOTS_CSP_DEFAULT_SRC = \` | Unexpected escape sequence at col 42 (Bun) / 43 (lint). A template-literal opener was written as `\`. |
| `src/security/csp.ts:3` | `\;` | Same cause. Closing delimiter is `\`. |
| `src/security/csp.ts:4` | `export const ZOOLIBOTS_CSP_SCRIPT_SRC = \self` | Same cause. Opening delimiter is `\`. |
| `src/security/csp.ts:6` | `export const ZOOLIBOTS_CSP_STYLE_SRC = \self` | Same cause. |
| `src/security/csp.ts:8` | `\;` | Same cause. |

Pattern: the flagged files have `\` where a backtick or quote was, and in the SQL lines a `\` where a placeholder (likely `$1`) was. Restoring delimiters alone is not enough for the SQL lines. See `docs/evidence/lint-fix.md` for the correction and the open questions. This diagnosis does not make the fix.

Correction: the first version of this file said the fix was only restoring delimiters. That was incomplete. Sibling files `src/actions/delete-animal.ts:3`, `src/actions/update-animal-status.ts:3` and `src/utils/animal-existence-check.ts:2` have the same placeholder corruption but parse without error, so oxlint does not flag them.

## Other lint output

40 warnings, mostly `unicorn(no-empty-file)` on empty dated files in `src/`. These are not syntax errors and are outside this diagnosis.

## Not changed

No file under `src`, `test`, `package.json`, or the lint config was edited. No oxlint config file exists in the repo root, so oxlint runs on its defaults.
