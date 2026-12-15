# Evidence: items 5, 6, and 9 (zoolibots-10of10 re-verify)

Checked by worker-4 against the current files. No edits were needed. README.md and .env.example were not changed in this pass.

## Item 5: "What a run costs" table

Count check, run against `README.md` (section "What a run costs") and `actions/**/ACTION.md` frontmatter:

```
TABLE_ROWS_FOR_ACTIONS=22 ACTION_FILES=22
TABLE_ACTIONS=ad-copy, business-plan-draft, call-notes-analysis, cash-flow-forecast, churn-radar, cold-email-campaign, competitor-brief, content-calendar, draft-invoice, draft-proposal, google-business-posts, growth-audit, lead-scraping, outreach-sequence, product-listing, rank-tracking, review-monitoring, sms-alerts, social-publishing, swot-analysis, tender-alerts, whatsapp-broadcast
MISSING=none
EXTRA=none
MISMATCH=none
```

Result: PASS. The table covers 22 actions, and each cost matches its ACTION.md value. The table also has a "Default skill" row, which is not an action and is not counted.

## Item 6: placeholder database credentials

`README.md:266`:

```
DATABASE_URL=postgres://<user>:<password>@localhost:5433/zoolibots
```

`README.md:265` (warning comment):

```
# Postgres. Replace <user> and <password> with your own values, and change the password before use.
```

`.env.example:9`:

```
DATABASE_URL=postgres://<user>:<password>@localhost:5433/zoolibots
```

`.env.example:8` (warning comment):

```
# Postgres (credit system + MCP auth). Replace <user> and <password> with your own values, and change the password before use.
```

Result: PASS. The placeholder is in place in both files, and each has the password warning.

## Item 9: runtime docs

README.md, "Quickstart > Prerequisites":

```
| **Node.js** | 24+ | Production. The published `zoolibots` bin (`dist/cli/index.js`) and `node dist/index.js` run on Node. |
| **Bun** | 1.4+ | Development and tests: install, watch mode, test runner, bundler. |
```

Script-runtime table:

```
| Script | Runtime | Command |
| `start` | Node 24 | `node src/index.ts` |
| `cli` | Node 24 | `node src/cli/index.ts` |
| `dev` | Bun | `bun --watch src/index.ts` |
| `build` | Bun | `bun build ...` writes `dist/` |
| `test` | Bun | `bun test` |
| `typecheck` | TypeScript (`tsc`) | `tsc --noEmit` |
| `db:setup` | Bun | `bun src/db/setup.ts` |
```

Result: PASS. The table matches the scripts in `package.json`. The engines line (`"node": ">=24"`) was not changed.
