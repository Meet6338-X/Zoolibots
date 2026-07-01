# Agent Instructions

## Stack

- **Runtime**: Node.js (TypeScript, type-stripped natively on Node 24+)
- **Bundler/tooling**: Bun (package manager + `bun build` compile)
- **Framework**: [Hono](https://hono.dev) for HTTP routing (`@hono/node-server`)
- **Entry points**: `src/index.ts` (API), `src/cli/index.ts` (`zoolibots` CLI)
- **AI**: Vercel AI SDK (`ai` + provider packages e.g. `@ai-sdk/openai`); keys via env (`OPENAI_API_KEY`, `AI_MODEL`)
- **Docs site**: Mintlify or Nextra (TBD)
- **Monorepo** (if it grows): Turborepo + Bun workspaces
- **Agentic workflows**: Inngest or Trigger.dev (TBD)
- **Analytics**: PostHog (product analytics + session replay + feature flags, open source)
- **Feature flags/experiments**: PostHog or Flagsmith (self-host)
- **Search**: Typesense or Meilisearch (self-host, fast)
- **Database**: Postgres (`postgres.js` driver, SQL migrations in `db/migrations/`)
- **MCP server**: `@modelcontextprotocol/sdk` Streamable HTTP at `/mcp` (stateless, Bearer API-key auth)

## Commands

- `bun run dev` — dev server with hot reload
- `bun run start` — run server
- `bun run cli` — run the `zoolibots` CLI (`node src/cli/index.ts`)
- `bun run build` — bundle to `dist/`
- `bun run typecheck` — `bun check` (typecheck + lint)
- `bun run db:setup` — run migrations + seed dev user/API key/credits

### Server endpoints

- `GET /health`, `GET /v1/catalog` — public
- `POST /mcp` — MCP server (Streamable HTTP); auth via `Authorization: Bearer zk_live_...`
- `GET /v1/credits/balance|usage|ledger`, `GET /v1/pricing` — user API key
- `POST /v1/admin/users|keys|credits/grant|pricing` — `X-Admin-Key` header

### Credit system

- Append-only `credit_ledger` + synced `credit_accounts.balance`; cost = DB `pricing` override > ACTION.md frontmatter > defaults (skill=1cr)
- Every skill/action run debits credits, logs `usage_events`, refunds on failure
- MCP tools: `zk_list_skills`, `zk_run_skill`, `zk_list_actions`, `zk_run_action`, `zk_credit_balance`, `zk_pricing`

### CLI usage

- `zoolibots list` — list all 66 skills
- `zoolibots <skill-id> "<task>"` — run a skill (e.g. `zoolibots marketing/seo-content "audit my site"`)
- `zoolibots <skill-id>` — show skill description + usage
- `zoolibots actions` — list all 22 actions grouped by tier
- `zoolibots action <id> "<input>"` — run an action; add `--save` to write output to `outputs/`
- Requires a provider API key (set via `zoolibots setup` → `.env`); `AI_MODEL` overrides default model
- Action runtime: `src/actions/registry.ts` (scans `actions/`) + `src/actions/runner.ts` (assembles ACTION.md + referenced SKILL.md bodies into the system prompt, checks integration env keys for Tier 2/3)

## Conventions

- Keep routes in `src/` modules; mount them on the root `Hono` app in `src/index.ts`
- Use `bun add` / `bun remove` for dependencies; prefer versions published >7 days ago

## Skills catalog (`skills/`)

- Each business-operation niche lives at `skills/<domain>/<skill>/SKILL.md`
- SKILL.md format: YAML frontmatter (`name`, `description` with trigger phrases) + concise operating instructions
- Skills are authored from researched best practices (official docs, VC/startup playbooks); cite sources where practical
- Third-party installed skills stay in `.agents/skills/` — do not modify them

### Catalog index

| # | Skill | Domain | Path |
|---|-------|--------|------|
| 1 | The Unicorn | Startups / high-growth tech | `skills/startups/the-unicorn/` |
| 2 | The Cash Cow | Product management / finance | `skills/finance/cash-cow/` |
| 3 | The Owl | Strategy & leadership | `skills/strategy/owl/` |
| 4 | The Bee | Operations & teamwork | `skills/operations/bee/` |
| 5 | The Fox | Marketing & negotiation | `skills/marketing/fox/` |
| 6 | The Elephant | Communication & culture | `skills/leadership/elephant/` |
| 7 | The Shark | Sales & M&A | `skills/sales/shark/` |
| 8 | The Chameleon | Consulting & client relations | `skills/consulting/chameleon/` |
| 9 | The Beaver | Project management & engineering | `skills/engineering/beaver/` |
| 10 | The Black Swan | Risk management | `skills/risk/black-swan/` |

### Task skills by domain

**Marketing** (`skills/marketing/`): `seo-content`, `social-media`, `video-content`, `paid-ads`, `email-marketing`, `influencer-outreach`, `pr-media`, `referral-loyalty`, `brand-identity`, `copywriting`, `cro`, `founder-branding`, `partnerships`, `whatsapp-commerce`, `market-research`, `competitive-analysis`

**Sales** (`skills/sales/`): `lead-gen`, `crm-pipeline`, `outreach-sequences`, `proposals-quoting`, `pricing-discount`, `negotiation-support`, `sales-enablement`

**Finance** (`skills/finance/`): `cash-cow` (persona), `bookkeeping`, `invoicing`, `cash-flow-forecast`, `cogs-analysis`, `fundraising-materials`, `tax-prep`

**Operations** (`skills/operations/`): `bee` (persona), `inventory`, `supply-chain`, `hiring`, `payroll`, `legal-compliance`, `cybersecurity`, `sop-documentation`

**Product** (`skills/product/`): `roadmap`, `user-research`, `product-analytics`, `qa-release`

**Customer Success** (`skills/customer-success/`): `support-triage`, `onboarding`, `retention-churn`, `community`

**E-commerce / Local** (`skills/ecommerce/`): `marketplace-listings`, `product-content`, `google-business`, `review-management`, `local-seo`, `fulfillment`, `local-services`

**Strategy** (`skills/strategy/`): `owl` (persona), `business-plan`, `okr-goals`, `swot-positioning`, `government-schemes`, `tender-bidding`

**Other personas**: `skills/startups/the-unicorn/`, `skills/leadership/elephant/`, `skills/consulting/chameleon/`, `skills/risk/black-swan/`

**Total**: 10 animal personas + 56 task skills = 66 skills

## Actions catalog (`actions/`)

- Executable capabilities (do work), vs. skills (advise). Specs live at `actions/<tier>/<action>/ACTION.md`.
- **Tier 1 — LLM only** (`tier-1-llm/`): 9 actions runnable with just a provider key
- **Tier 2 — API-integrated** (`tier-2-integrations/`): 8 actions using free-tier/self-hosted APIs (Brevo, Postiz, Apify, GBP API, etc.)
- **Tier 3 — Platform** (`tier-3-platform/`): 5 actions needing Postgres + Inngest + Tier 2 data
- Full index + free/self-hosted stack list: `actions/README.md`
