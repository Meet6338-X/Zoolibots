# Items 3 and 7: tooling and re-verification

## Changes

- `package.json`: added devDependencies `oxlint` (^1.98.0) and kept `typescript` at `^5.9.3`. Added script `"lint": "oxlint src test"`. `typecheck` was already `tsc --noEmit`, so it is unchanged. `@types/bun` is pinned to `1.4.5`.
- `bun.lock`: updated by `bun add` and `bun install`.
- `tsconfig.json`: not created. The file already exists and includes `test/**/*.ts`.
- Not edited: any source file, `docs/zoolibots-10of10.md`.

Decision: `bun add -d typescript` resolved to `typescript@7.0.2`, a major version above the existing `^5.9.3`. Approval covered installing TypeScript, not a major upgrade, so I restored `^5.9.3` with `bun add -d typescript@^5.9.3`.

## Command results

| Command | Exit | Last lines |
|---|---|---|
| `bun run typecheck` | 0 | `$ tsc --noEmit` (no diagnostics) |
| `bun run lint` | 1 | `error: script "lint" exited with code 1`; 9 errors, 40 warnings (listed below) |
| `bun test` | 0 | `14 pass`, `0 fail`, `76 expect() calls`, `Ran 14 tests across 3 files` |
| `bun run build` | 0 | `index.js 28.74 KB (entry point)`, `index.js 22.90 KB (entry point)` |

### Lint errors (not fixed; source files are not in scope)

- `src/actions/get-animal-by-id.ts:2:33` Unterminated string
- `src/utils/tracking.ts:2:16` and `:2:26` Invalid Unicode escape sequence
- `src/actions/search-animals.ts:3:6` Invalid Unicode escape sequence
- `src/security/csp.ts:1:43`, `:3:2`, `:4:42`, `:6:41`, `:8:2` Invalid Unicode escape sequence. The file uses `\` where TypeScript needs string literals.

### Lint warnings

40 warnings. Most are `unicorn(no-empty-file)` on empty dated files, such as `src/billing/billing-20260829-3.ts` and `src/db/db-20260827-1.ts`. The rest are `eslint(no-control-regex)` at `src/cli/ui.ts:71` and `:75`.

### Coverage note

`typecheck` passes, but `tsconfig.json` `include` does not list `src/security/`, `src/utils/`, `src/actions/search-animals.ts` or `src/actions/get-animal-by-id.ts`. Those files are not type-checked, and their syntax errors appear only in lint.

## Re-verification

Item 3, dev seed gate:

- `package.json:30` `"db:setup": "bun src/db/setup.ts"`
- `src/db/setup.ts:5` `const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);`
- `src/db/setup.ts:9` `const databaseHost = new URL(connectionString).hostname;`
- `src/db/setup.ts:11-14` `devSeedRequested` is true when `--dev-seed` is passed, or `NODE_ENV` is unset or `development`.
- `src/db/setup.ts:16-20` if the seed is requested and the host is not local, print `warning: dev seed refused...` to stderr and `process.exit(1)`. This runs before `migrate()`.
- Refuse-path tests: `test/dev-seed.test.ts:23` ("refuses to seed a non-local database when NODE_ENV is development") and `:34` ("refuses ... when --dev-seed is passed"). Both run the script as a subprocess against `db.example.com` and expect a non-zero exit, the warning on stderr, and no API key on stdout. Both pass in `bun test`.

Item 7, `@types/bun` pin:

- `package.json:44` `"@types/bun": "1.4.5",`
- `bun.lock:83` `"@types/bun": ["@types/bun@1.4.5", ...]`
- `bun --version` reports `1.4.5`. `bun pm ls` shows `@types/bun@1.4.5`.
