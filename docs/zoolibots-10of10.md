# zoolibots-10of10

Rebuilt from `docs/evidence/` only. The previous version is kept at `docs/zoolibots-10of10.before-rebuild.md`.

## Status by item

| Item | Status | Key output line | Source |
|---|---|---|---|
| 2. Admin key placeholder | PASS | `bun test test/admin-key.test.ts`: `5 pass`, `0 fail`, exit 0 | `docs/evidence/item-2.md` |
| 3. Dev seed guarded | PASS | `bun test` (full): `14 pass`, `0 fail`, exit 0; dev-seed refuse-path tests pass | `docs/evidence/item-3-7-tooling.md` |
| 4. Money-path tests | PASS | `bun test`: `22 pass`, `0 fail`, `88 expect() calls`, exit 0 | `docs/evidence/item-4-money-path.md` (ISSUES), `docs/evidence/idempotency-fix.md` (fixed, PASS) |
| 5. "What a run costs" table | PASS | `TABLE_ROWS_FOR_ACTIONS=22 ACTION_FILES=22`, `MISMATCH=none` | `docs/evidence/item-5-6-9.md` |
| 6. Placeholder database credentials | PASS | `.env.example:9: DATABASE_URL=postgres://<user>:<password>@localhost:5433/zoolibots` | `docs/evidence/item-5-6-9.md` |
| 7. `@types/bun` pinned | PASS | `package.json:44 "@types/bun": "1.4.5"` | `docs/evidence/item-3-7-tooling.md` |
| 9. Runtime docs | PASS | Prerequisites and script-runtime table match the `package.json` scripts | `docs/evidence/item-5-6-9.md` |
| Lint syntax errors (no item number in evidence) | PASS | `bun run lint`: exit 0, 36 rule-tagged warnings, no errors | `docs/evidence/lint-fix.md` (diagnosis: `docs/evidence/lint-diagnosis.md`) |
| 1. Billing | BLOCKED | User decision needed. Not done. | No evidence file |
| 10, 11. Deletes | BLOCKED | User decision needed. Not done. | No evidence file |

## Item notes

### Item 2: admin key placeholder

`usableAdminKey` in `src/credits/auth.ts` rejects unset, empty, whitespace-only, and `change-me` values. `requireAdmin` in `src/app.ts:64-65` returns `503 admin_key_not_configured` for an unusable key. The server still boots and logs a warning at startup. The key value is never logged.

### Item 3: dev seed guarded

`src/db/setup.ts` refuses to seed a non-local database (`localhost`, `127.0.0.1`, `::1`, `[::1]`) and exits 1 before migrations run. Refuse-path tests are in `test/dev-seed.test.ts:23` and `:34`.

### Item 4: money-path tests

The first run failed the idempotency case (`expected 7, received 4`). The idempotency fix added `idempotency_key` and a partial unique index in `db/migrations/003_credit_idempotency.sql`, and `debit()` takes an optional key. Worker-1 then passed the key in `test/ledger.test.ts` under Manager decision option A. The final run is `22 pass, 0 fail`.

### Item 5: run-cost table

All 22 actions on disk match their row in the README "What a run costs" table. No mismatches.

### Item 6: placeholder database credentials

`README.md:266` and `.env.example:9` use `<user>` and `<password>` placeholders, with a warning to change the password.

### Item 7: `@types/bun` pinned

`@types/bun` is pinned to `1.4.5`, matching the Bun runtime and `bun.lock`. TypeScript stays at `^5.9.3`.

### Item 9: runtime docs

The README prerequisites describe Node 24+ for production and Bun 1.4+ for development and tests. The script-runtime table matches the `package.json` scripts.

### Lint syntax errors

Nine oxlint errors came from stray `\` characters in seven source files. Each was fixed with `sql` tagged-template placeholders or restored string delimiters. `bun run lint` now exits 0 with 36 rule-tagged warnings. Details: `docs/evidence/lint-fix.md`.

## Fresh run (task-manager-1, brief `20261216-034200`)

These results come from the brief. They were not rerun in this pass.

- `bun test`: exit 0
- `bun run lint`: exit 0 (warnings only, 36 rule-tagged warnings)
- `bun run typecheck`: exit 0
- `bun run build`: exit 0

## Open points

1. Item 1 (billing) and items 10 and 11 (deletes) are user decisions. Not done.
2. `src/actions/list-animals.ts` still calls `db.query(...)`, which fails at runtime because `db` is a function. It is outside the lint brief and was not fixed. This comes from the brief; no evidence file covers this file.
3. The values in `src/security/csp.ts` contain newlines, and nothing imports them yet. Join them into one line before sending them as HTTP header values.

## Other findings from the evidence (not in the brief)

- `src/mcp/server.ts:69` and `:115` use `.catch(() => {})` on `refund(...)`. A failed refund leaves the user debited with no error. Not changed. Source: `docs/evidence/item-4-money-path.md`, finding 3.
- A repeated idempotency key stops the second charge, but the MCP run still executes again. Skipping duplicate execution is not done. Source: `docs/evidence/idempotency-fix.md`.
- `src/actions/delete-animal.ts:3`, `src/actions/update-animal-status.ts:3`, and `src/utils/animal-existence-check.ts:2` have the same stray-`\` placeholder corruption. They parse, so lint does not flag them, but they are likely runtime bugs. Not edited. Source: `docs/evidence/lint-fix.md`.
