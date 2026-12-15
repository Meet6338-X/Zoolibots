# Zoolibots improvement options

Scope: `CLAUDE.md`, `README.md`, and `package.json` only. Findings come from what those files state and from the config they declare. Source files under `src/` were not opened for this review, so claims about runtime behavior are marked as needing a code check.

Ranked by risk first, then effort. Line numbers refer to `README.md` unless a file is named.

Areas: Credits and billing; Security and config; Build and tooling; Repo and docs hygiene.

---

## 1. Credits and billing: bill only for live work

- **Area:** Credits and billing
- **Problem:** The README says Tier 2/3 specs "produce the deliverable and report which provider keys are configured" and that live provider clients are still roadmap items (`README.md:448`, `README.md:1066-1067`). The same actions are priced and debited as paid runs: `lead-scraping` 8 credits (`README.md:429`), `growth-audit` 25 (`README.md:442`), `tender-alerts` 6 (`README.md:446`). MCP runs debit before execution (`README.md:595`).
- **Change:** Either price Tier 2/3 runs at the LLM-only rate until a live client exists, or mark those runs as spec-only and skip the debit for them. Show the status in `zk_list_actions` output.
- **Effort:** M
- **Risk:** High. Customers pay for output the product says it does not yet produce, which invites refund disputes and trust loss.

## 2. Security and config: admin key placeholder in the copy-paste template

- **Area:** Security and config
- **Problem:** The env example sets `ADMIN_KEY=change-me` (`README.md:257`). Admin routes accept that key (`README.md:626`, `README.md:691`). Anyone who copies the template into a deployed `.env` gets a known admin key. The Security section says `.env.example` holds only placeholders (`README.md:1117`), but a placeholder that works is the problem.
- **Change:** Leave `ADMIN_KEY` blank in the example. At startup, refuse admin routes when the key is empty or equals a known placeholder. Return the existing `503 admin_key_not_configured` (`README.md:694`) in that case.
- **Effort:** S
- **Risk:** High. A known admin key can grant credits and change pricing (`README.md:641`, `README.md:642`).

## 3. Security and config: dev seed runs on any database

- **Area:** Security and config
- **Problem:** `db:setup` creates the user `dev@zoolibots.local`, issues a live `zk_live_...` key, and grants 1,000 credits (`README.md:270`). The script is `bun src/db/setup.ts` (`package.json:29`) and takes no environment check. Pointing `DATABASE_URL` at a shared or production database creates that account there.
- **Change:** Seed only when an explicit flag is passed (for example `--dev-seed`) or when `NODE_ENV` is unset or `development`. Print a warning and exit when the target is not local.
- **Effort:** S
- **Risk:** Medium-high. A known account with a live key and credits can exist on a real database.

## 4. Credits and billing: ledger has no tests described

- **Area:** Credits and billing
- **Problem:** The README lists atomic debit, refund-safe, and no-negative-balance guarantees (`README.md:752-758`). The test suite is one file, `test/smoke.test.ts`, covering "Registry, health, catalog, auth tests" (`README.md:910`). No test is listed for debit, refund, or the balance check. The verified test count is "7 pass, 0 fail" (`README.md:1019`).
- **Change:** Add `bun:test` cases for: debit at exact balance, debit one over balance (`INSUFFICIENT_CREDITS`, `README.md:598`), refund on failed run, and idempotent ledger entries (`README.md:202`). Run them against a real Postgres, as `README.md:1026` already requires.
- **Effort:** M
- **Risk:** Medium-high. The money path is the least-tested part of the product.

## 5. Credits and billing: cost table omits five actions

- **Area:** Credits and billing
- **Problem:** "What a run costs" lists 17 of 22 actions (`README.md:740-750`). Missing: `competitor-brief` (4, `README.md:419`), `sms-alerts` (4, `README.md:432`), `review-monitoring` (6, `README.md:433`), `rank-tracking` (4, `README.md:434`), `tender-alerts` (6, `README.md:446`).
- **Change:** Generate the table from action frontmatter, or add the five rows by hand and check the count in CI.
- **Effort:** S
- **Risk:** Low. Customers see wrong prices in the docs.

## 6. Security and config: default database credentials in the example

- **Area:** Security and config
- **Problem:** The example URL is `postgres://zoolibots:zoolibots@localhost:5433/zoolibots` (`README.md:254`). If that user exists on a shared server, the password is public in the README.
- **Change:** Use a placeholder such as `postgres://<user>:<password>@localhost:5433/zoolibots` and note that the password must be changed.
- **Effort:** S
- **Risk:** Medium. Low if only used locally, higher on shared hosts.

## 7. Build and tooling: unpinned dev dependency

- **Area:** Build and tooling
- **Problem:** `"@types/bun": "latest"` (`package.json:43`). Every other dependency uses a version range. CI uses `--frozen-lockfile` (`README.md:1034`), so the lockfile guards CI, but a fresh install or a lockfile update can pull a new major.
- **Change:** Pin `@types/bun` to a version that matches the Bun 1.4.5 in the tech stack (`README.md:933`).
- **Effort:** S
- **Risk:** Low to medium.

## 8. Build and tooling: no lint or format step

- **Area:** Build and tooling
- **Problem:** The scripts cover typecheck, test, and build only (`package.json:22-30`). The "Build and quality" section and the PR checklist list the same three steps (`README.md:1003-1011`, `README.md:1096-1100`). Nothing enforces style, unused code, or lint rules.
- **Change:** Add a `lint` script (for example `oxlint`) and run it in CI after typecheck. Start with the rules that catch unused exports and dead code.
- **Effort:** M
- **Risk:** Low.

## 9. Build and tooling: two runtimes for one codebase

- **Area:** Build and tooling
- **Problem:** `engines` requires Node 24 (`package.json:19-21`). The `start` and `cli` scripts run TypeScript through Node (`package.json:24-25`). The README requires Bun 1.4+ for install, test, and dev (`README.md:218`, `README.md:1004-1008`). Contributors need both runtimes and must know which script uses which.
- **Change:** Pick one runtime for development and one for production. Say which in the README prerequisites table and drop the one not used.
- **Effort:** S (documentation) or M (switching the start script).
- **Risk:** Low.

## 10. Repo hygiene: render binaries in git

- **Area:** Repo and docs hygiene
- **Problem:** Four video renders sit under `promo-video/renders/` (`README.md:993-995`, plus the v4.1 film, which is already a release asset at `README.md:992`). The largest is 34.74 MB (`README.md:995`). Every clone and history fetch pays for them.
- **Change:** Keep only the current film in git, or move all renders to GitHub Releases as v4.1 already does, and link them from the README.
- **Effort:** S
- **Risk:** Low. Bloated clones and slow CI checkouts.

## 11. Repo hygiene: legacy wildlife code and table

- **Area:** Repo and docs hygiene
- **Problem:** The schema keeps an `animals` table, described as "Legacy wildlife-monitoring table" (`README.md:865`, migration `002_animals.sql` at `README.md:872`). The project tree says the wildlife modules under `src/alerts`, `src/species`, `src/habitat`, `src/telemetry`, `src/sync` are "outside the v4.1 typed build" (`README.md:924`) and that `src/...` holds "legacy scaffold" modules (`README.md:906`).
- **Change:** Delete the wildlife modules and drop `animals` with a new migration, after confirming nothing imports them. Until then, exclude them from the typecheck explicitly so their state is visible.
- **Effort:** M
- **Risk:** Low to medium. Dead code confuses readers and can hide type errors if it is excluded silently.

---

## Notes on what was not checked

- The test counts and build sizes at `README.md:1016-1024` were not re-run.
- Claims in the Security section (timing-safe admin comparison at `README.md:1113`, SHA-256 key storage at `README.md:1111`) need a code check in `src/credits/auth.ts` and `src/app.ts`.
- `docs/api.md` and `docs/overview.md` were not read, since the brief names three files.
