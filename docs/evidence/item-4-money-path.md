# Item 4: money-path tests

Result: ISSUES (3 of 4 cases pass; the idempotency case fails)
Test file: test/ledger.test.ts (new)
Database: real Postgres 16.15 at localhost:5433 (DATABASE_URL from .env). No mocks.

## Cases

| Case | Result |
|------|--------|
| debit at exact balance succeeds | pass |
| debit one over balance throws InsufficientCreditsError (balance 10, required 11) | pass |
| refund after a failed run restores the debit | pass |
| same idempotency key does not double-debit | FAIL: expected 7, received 4 |

## Command and output

    cd C:\Users\meetc\Projects\Zoolibots && bun test

    bun test v1.4.5 (a7733435c)

    test\ledger.test.ts:
    (fail) idempotency > the same idempotency key does not double-debit [29.00ms]

     17 pass
     1 fail
     82 expect() calls
    Ran 18 tests across 4 files. [1.58s]

Exit code: 1

Single file run (`bun test test/ledger.test.ts`): 3 pass, 1 fail, exit 1.

## Findings

1. No idempotency key exists. src/credits/ledger.ts `debit()` takes no key, and no migration (db/migrations/001_init.sql, 002_animals.sql) defines one. Two debits with the same reference both post. The failing test shows this.
2. The error code is not on the error. `InsufficientCreditsError` (src/credits/ledger.ts:3) has no `code`. The string INSUFFICIENT_CREDITS comes from src/mcp/server.ts:21. The test asserts the class and its fields, not the string.
3. Refund errors are swallowed. src/mcp/server.ts:69 and :115 use `.catch(() => {})` on `refund(...)`. A failed refund would leave the user debited with no error. This conflicts with the no-swallowed-errors rule. Not changed here (src is out of scope).

No test rows left behind: 0 rows named ledger-test after the run.
