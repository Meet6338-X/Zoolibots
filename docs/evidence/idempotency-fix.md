# Idempotency fix: evidence

Task: zoolibots-fix-real-bugs 1, money path double-debit on a repeated idempotency key.
Conditions: 20261216-004900 (Manager).

Result: ISSUES. The key fix works and is verified against the real Postgres. `test/ledger.test.ts` still fails because it passes no idempotency key. That test is outside this task's edit rights.

## Duplicate count (before the unique constraint)

Database: `zoolibots-pg` (localhost:5433, the `DATABASE_URL` in `.env`). Only this container was touched.

- Ledger rows before the change: 4.
- Duplicate idempotency keys: 0. The column did not exist, so no key had ever been stored.
- Duplicate `(user_id, ref_type, ref_id)` groups: 1. That group is one usage debit (-1) and its refund (+1). It is a normal pair, not a duplicate debit.

No duplicates existed, so the constraint could be added.

## Changes

- `db/migrations/003_credit_idempotency.sql`: adds `credit_ledger.idempotency_key text` and a partial unique index on `(user_id, idempotency_key) where idempotency_key is not null`.
- Applied to `zoolibots-pg` only, inside one transaction, and recorded in `schema_migrations`:

  ```
  ALTER TABLE
  CREATE INDEX
  INSERT 0 1
  APPLY_EXIT=0
  ```

  `schema_migrations` now lists `001_init.sql` and `003_credit_idempotency.sql`. `002_animals.sql` is not recorded there. That predates this task.

- `src/credits/ledger.ts` `debit(...)`: takes an optional `idempotencyKey` as the sixth argument. The ledger insert runs first, with `on conflict (user_id, idempotency_key) where idempotency_key is not null do nothing returning id`. If no row comes back, the function returns without touching the balance. Otherwise the balance update runs and throws `InsufficientCreditsError` on shortfall. The transaction rolls back on that error.
- `src/mcp/server.ts`: `zk_run_skill` and `zk_run_action` accept an optional `idempotencyKey` (1 to 128 characters) and pass it to `debit`.
- `test/idempotency-key.test.ts` (new): four tests.

## Test output

```
$ bun test test/idempotency-key.test.ts
 4 pass
 0 fail
 6 expect() calls
Ran 4 tests across 1 file. [377.00ms]
Exit code: 0
```

Cases: a repeated key debits once and posts one row; different keys each debit; the same key for two users debits each once; runs without a key still charge each time.

## Unchanged failing test

```
$ bun test test/ledger.test.ts
(fail) idempotency > the same idempotency key does not double-debit
Expected: 7
Received: 4
 3 pass
 1 fail
Exit code: 1
```

The test calls `debit(userId, 3, "skill", "idem-key-1")` twice with no key argument. Without a key, repeat runs must charge, so this test will keep failing until it passes a key. Changing it needs the Manager's decision.

## Full suite, typecheck, build

```
$ bun test
 21 pass
 1 fail   (the test/ledger.test.ts case above)
Ran 22 tests across 5 files.

$ bun run typecheck
test/ledger.test.ts(9,18): error TS18048: 'user' is possibly 'undefined'.
Exit code: 2

$ bun run build
  index.js  22.90 KB  (entry point)
Exit code: 0
```

The typecheck error is in `test/ledger.test.ts`, which this task does not own. The same pattern is fixed in `test/idempotency-key.test.ts`.

## Scope notes

- A repeated key posts nothing and returns success. The MCP run still executes again, and `usage_events` gets a second row. Charging is correct; skipping duplicate execution is not done here.
- Worker-2's lint files were not touched.
- No commit, push, deploy, or deletes.

## Item 4 continued: test/ledger.test.ts (worker-1)

Manager decision 20261216-020356 (option A). Edit rights: `test/ledger.test.ts` only.

Changes:
- `newUser` helper: throws `Error("insert into users returned no row")` when the insert returns no row. Clears typecheck error TS18048 at line 9.
- Idempotency test: both `debit` calls now pass `undefined` as the note and `"idem-key-1"` as the sixth argument (idempotencyKey). Expected value 7 unchanged.

Database: `DATABASE_URL` in `.env` points at `localhost:5433`.

```
$ bun test test/ledger.test.ts
 4 pass
 0 fail
 6 expect() calls
Ran 4 tests across 1 file. [908.00ms]
EXIT=0

$ bun test
 22 pass
 0 fail
 88 expect() calls
Ran 22 tests across 5 files. [2.82s]
EXIT=0

$ bun run typecheck
$ tsc --noEmit
EXIT=0
```

Result: PASS. All three commands exit 0. Item 4 is complete.
