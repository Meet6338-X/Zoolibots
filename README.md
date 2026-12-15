<div align="center">
  <img src="assets/readme-hero.svg" alt="Zoolibots — business operations AI platform" width="100%" />
</div>

<h1 align="center">Zoolibots</h1>

<h3 align="center">Your business operations team in one command.</h3>

<p align="center">
  Zoolibots turns a business into a programmable organization:<br />
  <strong>66 expert skills</strong>, <strong>22 executable actions</strong>, a first-class CLI,<br />
  an MCP server, and a credit ledger that meters every remote run.
</p>

<p align="center">
  <a href="https://github.com/Meet6338-X/Zoolibots/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/Meet6338-X/Zoolibots/actions/workflows/ci.yml/badge.svg" /></a>
  <a href="https://github.com/Meet6338-X/Zoolibots/releases/tag/v4.1.0"><img alt="Version 4.1.0" src="https://img.shields.io/badge/version-4.1.0-1D63FF?style=for-the-badge" /></a>
  <a href="LICENSE"><img alt="License Apache 2.0" src="https://img.shields.io/badge/license-Apache_2.0-0B2FA8?style=for-the-badge&logo=apache" /></a>
  <a href="https://www.typescriptlang.org/"><img alt="TypeScript 5.9" src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white" /></a>
  <a href="https://bun.sh/"><img alt="Bun 1.4" src="https://img.shields.io/badge/Bun-1.4-000000?style=for-the-badge&logo=bun&logoColor=white" /></a>
</p>

<p align="center">
  <a href="https://nodejs.org/"><img alt="Node.js 24+" src="https://img.shields.io/badge/Node.js-24%2B-5FA04E?style=for-the-badge&logo=node.js&logoColor=white" /></a>
  <a href="https://hono.dev/"><img alt="Hono 4.13" src="https://img.shields.io/badge/Hono-4.13-E36002?style=for-the-badge" /></a>
  <a href="https://modelcontextprotocol.io/"><img alt="MCP 1.32" src="https://img.shields.io/badge/MCP-1.32-1D63FF?style=for-the-badge" /></a>
  <a href="https://www.postgresql.org/"><img alt="Postgres 16+" src="https://img.shields.io/badge/Postgres-16%2B-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" /></a>
  <a href="#contributing"><img alt="PRs welcome" src="https://img.shields.io/badge/PRs-welcome-28C840?style=for-the-badge" /></a>
</p>

<p align="center">
  <a href="#quickstart">Quickstart</a> ·
  <a href="#the-66-skill-catalog">Skills</a> ·
  <a href="#the-22-action-catalog">Actions</a> ·
  <a href="#cli-reference">CLI</a> ·
  <a href="#mcp-server">MCP</a> ·
  <a href="#rest-api">API</a> ·
  <a href="#credit-system">Credits</a> ·
  <a href="#zoolibots-v41-launch-film">Video</a> ·
  <a href="#build-and-quality">Build</a>
</p>

---

## Zoolibots v4.1 launch film

<p align="center">
  <a href="https://github.com/Meet6338-X/Zoolibots/releases/download/v4.1.0/zoolibots-v4-1min.mp4">
    <img src="promo-video/renders/zoolibots-v4-preview.webp" alt="Zoolibots v4.1 launch film" width="100%" />
  </a>
</p>

> One machine. One team. Your business, 24/7.
>
> — Zoolibots v4.1 launch film

---

## Table of contents

- [What is Zoolibots?](#what-is-zoolibots)
- [The operating system of a business](#the-operating-system-of-a-business)
- [Architecture](#architecture)
- [Quickstart](#quickstart)
- [The 66-skill catalog](#the-66-skill-catalog)
- [The 22-action catalog](#the-22-action-catalog)
- [CLI reference](#cli-reference)
- [MCP server](#mcp-server)
- [REST API](#rest-api)
- [Credit system](#credit-system)
- [AI providers](#ai-providers)
- [Integrations](#integrations)
- [Database schema](#database-schema)
- [Project structure](#project-structure)
- [Tech stack](#tech-stack)
- [Promo video pipeline](#promo-video-pipeline)
- [Build and quality](#build-and-quality)
- [Release 4.1.0](#release-410)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [Security](#security)
- [License](#license)
- [Acknowledgements](#acknowledgements)

---

## What is Zoolibots?

**Zoolibots is a company in a box.** It packages the repeatable work of running a business — marketing, sales, finance, operations, product, support, e-commerce, and strategy — into a single, composable system.

| Layer | What it gives you |
|---|---|
| **Skills** | 66 expert playbooks. Each `SKILL.md` is a focused operating manual with triggers, frameworks, and output standards. |
| **Actions** | 22 executable specs. Each `ACTION.md` turns a brief into a real deliverable: a sequence, proposal, invoice, listing, audit, or plan. |
| **CLI** | `zoolibots <skill> "<task>"` and `zoolibots action <id> "<input>"`. Runs locally with your own AI provider key. |
| **MCP server** | Six tools exposed over Streamable HTTP at `POST /mcp`. Drop Zoolibots into Claude, Cursor, or any MCP-compatible client. |
| **Credit ledger** | An append-only Postgres ledger, synced account balances, usage events, refunds, and admin-managed pricing. |
| **HTTP API** | Health, catalog, credits, pricing, and admin endpoints on a Hono server. |

### Why it exists

Small teams do not have a marketing department, a sales ops team, a finance function, an HR department, and a strategy group. They have a founder, a laptop, and a growing list of things that should have been automated yesterday.

Zoolibots gives that team the **org chart of a much larger company** — without hiring, onboarding, or tool sprawl. Every skill is opinionated. Every action produces something you can send, publish, file, or run. Every remote execution is metered, so you pay for output instead of seats.

> **Built India-first, usable anywhere.** GST invoices, WhatsApp commerce, government schemes, tender bidding, local SEO, and marketplace listings are first-class skills — while the rest of the catalog travels.

### The proof points

| Metric | Value |
|---|---:|
| Expert skills | **66** |
| Executable actions | **22** |
| Skill domains | **13** |
| Action tiers | **3** |
| Animal personas | **10** |
| Task skills | **56** |
| MCP tools | **6** |
| HTTP routes | **11** |
| Credit range | **1–25 credits** per run |
| Current release | **4.1.0** |

---

## The operating system of a business

Zoolibots is organized like a company, not like a folder of prompts.

| Department | Mandate | Skills |
|---|---|---:|
| **Marketing** | Get found, get attention, get chosen. | 17 |
| **Sales** | Turn attention into pipeline, proposals, and revenue. | 8 |
| **Finance** | Keep the money honest: invoices, costs, cash, tax, fundraising. | 7 |
| **Operations** | Make the machine run: people, supply, legal, security, SOPs. | 8 |
| **Product** | Decide what to build, learn why, ship it, measure it. | 4 |
| **Customer Success** | Onboard, support, retain, and build community. | 4 |
| **E-commerce** | Win local and marketplace demand, then fulfill it. | 7 |
| **Strategy** | Choose the battlefield: plans, positioning, OKRs, tenders, schemes. | 6 |
| **Startups** | Think at venture scale. | 1 |
| **Leadership** | Communicate with clarity and build culture. | 1 |
| **Consulting** | Adapt to the client in front of you. | 1 |
| **Risk** | See the black swan before it lands. | 1 |
| **Engineering** | Run projects and technical work without chaos. | 1 |

> **Market → Sell → Money → Run.** That is the operating loop. Zoolibots covers every step.

---

## Architecture

```mermaid
flowchart LR
  subgraph CLIENTS["Clients"]
    CLI["zoolibots CLI"]
    MCPC["MCP clients<br/>Claude · Cursor · ChatGPT"]
    HTTPC["HTTP clients<br/>curl · apps · scripts"]
  end

  subgraph CORE["Zoolibots Core"]
    API["Hono API<br/>/health · /v1/*"]
    MCPS["MCP server<br/>POST /mcp"]
    REG["Catalog registries<br/>skills + actions"]
    RUN["Execution runner<br/>ACTION.md + SKILL.md"]
    CRED["Credit ledger<br/>debit · refund · usage"]
  end

  subgraph DATA["Data"]
    PG[("Postgres 16+<br/>users · keys · ledger · pricing")]
  end

  subgraph AI["AI providers"]
    OAI["OpenAI"]
    ANT["Anthropic"]
    GEM["Google Gemini"]
  end

  subgraph INT["Tier 2/3 integrations"]
    EMAIL["Brevo · Resend · SMTP"]
    SCRAPE["Apify · SerpAPI"]
    MSG["WhatsApp Cloud API · MSG91"]
    SOCIAL["Postiz · Meta · LinkedIn"]
    ANALYTICS["PostHog"]
  end

  CLI --> API
  MCPC --> MCPS
  HTTPC --> API
  API --> MCPS
  API --> REG
  MCPS --> REG
  MCPS --> RUN
  REG --> RUN
  RUN --> CRED
  CRED --> PG
  RUN --> AI
  RUN -. configured keys .-> INT
```

### Request lifecycle

1. A client resolves a skill or action from the catalog.
2. For remote runs, Zoolibots prices the run, debits the credit ledger, and writes an idempotent ledger entry.
3. The runner assembles the `ACTION.md` spec plus every referenced `SKILL.md` into a system prompt.
4. The selected AI provider streams the deliverable.
5. A `usage_events` row records the user, reference, credits, input summary, output, and status.
6. If execution fails, the credits are refunded and the failure is logged.

> **Local CLI runs** use your own provider key directly and do not touch the hosted credit ledger. **MCP runs** are the metered, ledger-backed path.

---

## Quickstart

### Prerequisites

| Requirement | Version | Why |
|---|---|---|
| **Node.js** | 24+ | Production. The published `zoolibots` bin (`dist/cli/index.js`) and `node dist/index.js` run on Node. |
| **Bun** | 1.4+ | Development and tests: install, watch mode, test runner, bundler. |
| **PostgreSQL** | 16+ | Users, API keys, credits, usage, pricing. |
| **AI provider key** | — | OpenAI, Anthropic, or Google Gemini. |

Which script uses which runtime:

| Script | Runtime | Command |
|---|---|---|
| `start` | Node 24 | `node src/index.ts` |
| `cli` | Node 24 | `node src/cli/index.ts` |
| `dev` | Bun | `bun --watch src/index.ts` |
| `build` | Bun | `bun build ...` writes `dist/` |
| `test` | Bun | `bun test` |
| `typecheck` | TypeScript (`tsc`) | `tsc --noEmit` |
| `db:setup` | Bun | `bun src/db/setup.ts` |

### 1. Clone and install

```bash
git clone https://github.com/Meet6338-X/Zoolibots.git
cd Zoolibots
bun install
```

### 2. Configure the environment

```bash
cp .env.example .env
```

On Windows:

```powershell
Copy-Item .env.example .env
```

Edit `.env`:

```dotenv
# AI provider (pick one)
OPENAI_API_KEY=sk-...
AI_PROVIDER=openai
AI_MODEL=gpt-4o-mini
# ANTHROPIC_API_KEY=sk-ant-...
# GOOGLE_GENERATIVE_AI_API_KEY=...

# Postgres. Replace <user> and <password> with your own values, and change the password before use.
DATABASE_URL=postgres://<user>:<password>@localhost:5433/zoolibots

# Admin routes
ADMIN_KEY=change-me

# Server
PORT=3000
HOST=0.0.0.0
```

### 3. Prepare the database

```bash
bun run db:setup
```

This applies `db/migrations/*.sql`, creates the dev user (`dev@zoolibots.local`), issues a `zk_live_...` API key, and grants 1,000 starter credits. The key is printed **once** — save it.

### 4. Start the server

```bash
bun run dev
```

```text
Zoolibots v4.1.0 listening on http://0.0.0.0:3000
  health   http://localhost:3000/health
  catalog  http://localhost:3000/v1/catalog
  mcp      http://localhost:3000/mcp
```

Verify:

```bash
curl http://localhost:3000/health
```

```json
{
  "status": "ok",
  "service": "zoolibots",
  "version": "4.1.0",
  "uptimeSeconds": 3,
  "skills": 66,
  "actions": 22
}
```

### 5. Run your first skill

```bash
bun run cli setup
bun run cli list
bun run cli marketing/seo-content "Audit example.com for technical SEO gaps and give me a 30-day fix plan"
```

### 6. Produce your first deliverable

```bash
bun run cli action outreach-sequence "B2B SaaS founders in India, 50 leads, 7 touches" --save
```

The output is streamed to the terminal and written to `outputs/` when `--save` is present.

---

## The 66-skill catalog

**10 animal personas + 56 task skills = 66 expert operating manuals.** Each skill lives at `skills/<domain>/<skill>/SKILL.md`.

### By department

| Department | Count | Skills |
|---|---:|---|
| **Marketing** | 17 | `brand-identity` · `competitive-analysis` · `copywriting` · `cro` · `email-marketing` · `founder-branding` · `fox` · `influencer-outreach` · `market-research` · `paid-ads` · `partnerships` · `pr-media` · `referral-loyalty` · `seo-content` · `social-media` · `video-content` · `whatsapp-commerce` |
| **Sales** | 8 | `crm-pipeline` · `lead-gen` · `negotiation-support` · `outreach-sequences` · `pricing-discount` · `proposals-quoting` · `sales-enablement` · `shark` |
| **Finance** | 7 | `bookkeeping` · `cash-cow` · `cash-flow-forecast` · `cogs-analysis` · `fundraising-materials` · `invoicing` · `tax-prep` |
| **Operations** | 8 | `bee` · `cybersecurity` · `hiring` · `inventory` · `legal-compliance` · `payroll` · `sop-documentation` · `supply-chain` |
| **Product** | 4 | `product-analytics` · `qa-release` · `roadmap` · `user-research` |
| **Customer Success** | 4 | `community` · `onboarding` · `retention-churn` · `support-triage` |
| **E-commerce** | 7 | `fulfillment` · `google-business` · `local-seo` · `local-services` · `marketplace-listings` · `product-content` · `review-management` |
| **Strategy** | 6 | `business-plan` · `government-schemes` · `okr-goals` · `owl` · `swot-positioning` · `tender-bidding` |
| **Startups** | 1 | `the-unicorn` |
| **Leadership** | 1 | `elephant` |
| **Consulting** | 1 | `chameleon` |
| **Risk** | 1 | `black-swan` |
| **Engineering** | 1 | `beaver` |
| **Total** | **66** | |

### The 10 animal personas

The personas are the senior operators in the building. They bring a point of view, not just a checklist.

| Persona | Domain | Mandate |
|---|---|---|
| **The Unicorn** | Startups / high-growth tech | Venture-scale thinking, category design, hypergrowth. |
| **The Cash Cow** | Product management / finance | Profitability, unit economics, durable cash generation. |
| **The Owl** | Strategy & leadership | See the whole board. Choose the move. |
| **The Bee** | Operations & teamwork | Make the system hum through coordination and cadence. |
| **The Fox** | Marketing & negotiation | Attention, persuasion, and the clever angle. |
| **The Elephant** | Communication & culture | Memory, trust, and clear communication at scale. |
| **The Shark** | Sales & M&A | Momentum, leverage, and the close. |
| **The Chameleon** | Consulting & client relations | Adapt to the room without losing the outcome. |
| **The Beaver** | Project management & engineering | Build the dam. Ship the thing. Keep it standing. |
| **The Black Swan** | Risk management | Find the failure mode before it finds you. |

### Using a skill

```bash
# Canonical id
bun run cli marketing/seo-content "audit my site"

# Short name (resolved automatically)
bun run cli seo-content "audit my site"

# Override the model for one run
bun run cli marketing/seo-content "audit my site" --model gpt-4o-mini
```

### Adding a skill

```text
skills/<domain>/<skill-name>/SKILL.md
```

```markdown
---
name: your-skill
description: Use when the user needs ... (include trigger phrases)
---

# Your Skill

## Operating principles
...

## Workflow
...

## Output standard
...
```

The registry parses YAML frontmatter, walks the tree, and exposes the skill to both the CLI and MCP server automatically. No build step, no code change.

---

## The 22-action catalog

**Skills teach the how. Actions do the work.** Each action is an `ACTION.md` spec with inputs, outputs, pipeline, required integrations, credit cost, and a definition of done. Actions can pull in skills as system prompts.

### Tier 1 — LLM only (9)

Runs with just an AI provider key. No external accounts.

| Action | Credits | Deliverable |
|---|---:|---|
| `outreach-sequence` | 2 | Multi-touch cold email / DM / WhatsApp sequence. |
| `draft-proposal` | 5 | Client-ready proposal with scope, pricing, and timeline. |
| `ad-copy` | 1 | Platform-specific ad variants and hooks. |
| `product-listing` | 2 | Marketplace listing with title, bullets, and specs. |
| `draft-invoice` | 1 | GST-ready invoice with line items and totals. |
| `call-notes-analysis` | 1 | CRM-ready structured notes and next steps. |
| `swot-analysis` | 3 | SWOT plus prioritized actions. |
| `business-plan-draft` | 8 | Full business plan draft. |
| `competitor-brief` | 4 | Competitor teardown and positioning implications. |

### Tier 2 — API-integrated (8)

Each spec names free-tier or self-hosted providers. The runner detects configured keys and tells the model what is live.

| Action | Credits | Integration surface |
|---|---:|---|
| `cold-email-campaign` | 15 | Brevo · Listmonk · Resend · SMTP |
| `whatsapp-broadcast` | 10 | Meta WhatsApp Cloud API · AiSensy · WAHA · Telegram |
| `lead-scraping` | 8 | Apify · SerpAPI · Crawl4AI · Playwright |
| `social-publishing` | 5 | Postiz · Buffer · Meta · LinkedIn · YouTube |
| `google-business-posts` | 3 | Google Business Profile API · Places API |
| `sms-alerts` | 4 | MSG91 · Twilio · Jasmin / PlaySMS · ntfy |
| `review-monitoring` | 6 | GBP API · Apify Maps · changedetection.io |
| `rank-tracking` | 4 | Serposcope · SerpAPI · Google Search Console |

### Tier 3 — Platform (5)

Combines multiple data sources and platform state.

| Action | Credits | Combines |
|---|---:|---|
| `growth-audit` | 25 | Tier 2 signals + PostHog + full growth diagnosis |
| `churn-radar` | 10 | Postgres customer data + usage events |
| `cash-flow-forecast` | 8 | Invoices + expenses + payment history |
| `content-calendar` | 12 | LLM + social publishing pipeline |
| `tender-alerts` | 6 | Tender scraping + business profile matching |

> **Execution honesty:** Tier 2/3 specs are complete and integration-aware. The current runner produces the deliverable and reports which provider keys are configured. Turnkey live API clients for every provider are the Phase B/C roadmap — see [Roadmap](#roadmap).

### Using an action

```bash
# By short name
bun run cli action outreach-sequence "B2B SaaS founders, India, 50 leads"

# By canonical id
bun run cli action tier-1-llm/draft-proposal "Acme Corp, website redesign, ₹2.5L budget"

# Save the deliverable
bun run cli action draft-invoice "Acme Corp, 3 months retainer, 18% GST" --save
```

### Adding an action

```text
actions/<tier>/<action-name>/ACTION.md
```

```markdown
---
name: your-action
tier: tier-1-llm
credits: 2
requires: [llm]
status: spec
---

# Your Action

## Inputs
...

## Output
...

## Pipeline
...

## Definition of done
...
```

The registry reads the tier from the directory, the cost from frontmatter, and the body as the executable spec. The runner resolves any `skills/<domain>/<name>` references automatically.

---

## CLI reference

The CLI is the fastest way to use Zoolibots. It streams output, supports model overrides, and can save deliverables.

```text
zoolibots list                     list all skills
zoolibots actions                  list all actions
zoolibots setup                    configure AI provider + API key
zoolibots <skill> "<task>"         run a skill
zoolibots action <id> "<input>"    run an action
zoolibots <skill> --model <id>     override the AI model
```

### Commands

| Command | What it does |
|---|---|
| `bun run cli` | Print the banner, skill map, and usage. |
| `bun run cli list` | List all 66 skills grouped by domain. |
| `bun run cli actions` | List all 22 actions grouped by tier, with credits. |
| `bun run cli setup` | Interactive provider picker; writes the key to `.env`. |
| `bun run cli <skill-id> "<task>"` | Stream a skill run. |
| `bun run cli action <action-id> "<input>"` | Stream an action run. |
| `bun run cli action <id> "<input>" --save` | Also write the output to `outputs/`. |
| `bun run cli ... --model <model-id>` | Override `AI_MODEL` for one run. |

### Examples

```bash
# Marketing
bun run cli marketing/paid-ads "D2C skincare brand, ₹50k/month, Meta + Google"

# Sales
bun run cli sales/proposals-quoting "Website redesign for a 40-person logistics company"

# Finance
bun run cli finance/cash-flow-forecast "13-week forecast from attached invoices"

# Operations
bun run cli operations/hiring "First customer-success hire, remote, India"

# Strategy
bun run cli strategy/okr-goals "Q1 OKRs for a bootstrapped SaaS at ₹40L ARR"

# E-commerce
bun run cli ecommerce/marketplace-listings "Handmade ceramic mugs, Amazon India + Etsy"

# Action + save
bun run cli action growth-audit "acme.in, B2B SaaS, 200 signups/month" --save
```

### Built binary

```bash
bun run build
node dist/cli/index.js list
node dist/cli/index.js action ad-copy "D2C coffee brand, Meta, 3 variants"
```

The CLI uses your provider key directly. It does not require Postgres and does not debit the hosted credit ledger.

---

## MCP server

Zoolibots exposes six tools over **Streamable HTTP** at `POST /mcp`. The transport is stateless: a fresh server and transport are created per request, authenticated by a `zk_live_...` bearer key.

### Client configuration

```json
{
  "mcpServers": {
    "zoolibots": {
      "type": "http",
      "url": "http://localhost:3000/mcp",
      "headers": {
        "Authorization": "Bearer zk_live_your_key_here"
      }
    }
  }
}
```

> The exact config key varies by client (`url`, `serverUrl`, or `command`). Zoolibots speaks standard Streamable HTTP, so any MCP-compatible client can connect.

### Tools

| Tool | Purpose | Credits |
|---|---|---:|
| `zk_list_skills` | List all 66 skills. | 0 |
| `zk_run_skill` | Run a skill against a task. | Skill price (default 1) |
| `zk_list_actions` | List all 22 actions by tier, credits, and requirements. | 0 |
| `zk_run_action` | Execute an action and return the deliverable. | Action price (1–25) |
| `zk_credit_balance` | Read balance and recent usage. | 0 |
| `zk_pricing` | Read effective pricing for every skill and action. | 0 |

### Metering behavior

- `zk_run_*` debits **before** execution.
- Success writes a `usage_events` row and returns the new balance.
- Failure refunds the credits and logs an error event.
- Insufficient balance returns `INSUFFICIENT_CREDITS` with the current balance and required amount.

### Example MCP session

```text
→ zk_run_action
  action: tier-1-llm/outreach-sequence
  input: "B2B SaaS founders in India, 50 leads, 7 touches"

← [tier-1-llm/outreach-sequence · -2cr · balance 998]

  Day 1 — LinkedIn connection note
  Day 2 — Email 1: the pattern interrupt
  ...
```

---

## REST API

Base URL: `http://localhost:3000`. All execution over HTTP happens through MCP at `POST /mcp`; the REST surface covers catalog, credits, pricing, and administration.

### Authentication

| Type | Header | Used by |
|---|---|---|
| Public | — | `/health`, `/v1/catalog` |
| User key | `Authorization: Bearer zk_live_...` | `/mcp`, `/v1/credits/*`, `/v1/pricing` |
| Admin key | `X-Admin-Key: <ADMIN_KEY>` | `/v1/admin/*` |

### Endpoints

| Method | Path | Auth | Purpose |
|---|---|---|---|
| `GET` | `/health` | Public | Liveness, version, catalog counts. |
| `GET` | `/v1/catalog` | Public | Full skills + actions catalog with domain counts. |
| `POST` | `/mcp` | Bearer | MCP Streamable HTTP endpoint. |
| `GET` | `/v1/credits/balance` | Bearer | Current credit balance. |
| `GET` | `/v1/credits/usage?limit=20` | Bearer | Recent usage events (max 100). |
| `GET` | `/v1/credits/ledger?limit=50` | Bearer | Ledger history (max 200). |
| `GET` | `/v1/pricing` | Bearer | Effective price for every skill and action. |
| `POST` | `/v1/admin/users` | Admin | Create a user. |
| `POST` | `/v1/admin/keys` | Admin | Issue a `zk_live_...` API key. |
| `POST` | `/v1/admin/credits/grant` | Admin | Grant credits and return the new balance. |
| `POST` | `/v1/admin/pricing` | Admin | Override a skill or action price. |

### Read examples

```bash
curl http://localhost:3000/health
curl http://localhost:3000/v1/catalog

curl -H "Authorization: Bearer $ZOOLIBOTS_API_KEY" \
  http://localhost:3000/v1/credits/balance

curl -H "Authorization: Bearer $ZOOLIBOTS_API_KEY" \
  "http://localhost:3000/v1/pricing"
```

### Admin examples

```bash
# Create a user
curl -X POST http://localhost:3000/v1/admin/users \
  -H "X-Admin-Key: $ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"Acme","email":"ops@acme.test","type":"business"}'

# Issue an API key
curl -X POST http://localhost:3000/v1/admin/keys \
  -H "X-Admin-Key: $ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{"userId":"<uuid>","label":"production"}'

# Grant credits
curl -X POST http://localhost:3000/v1/admin/credits/grant \
  -H "X-Admin-Key: $ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{"userId":"<uuid>","amount":500,"note":"launch package"}'

# Override pricing
curl -X POST http://localhost:3000/v1/admin/pricing \
  -H "X-Admin-Key: $ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{"kind":"action","refId":"outreach-sequence","credits":3}'
```

### Error model

| Status | Code | Meaning |
|---:|---|---|
| `400` | `invalid_body` | Zod validation failed; `issues` contains details. |
| `401` | `missing_bearer_token` / `invalid_api_key` | Missing or revoked user key. |
| `401` | `invalid_admin_key` | Wrong or missing `X-Admin-Key`. |
| `402` | `insufficient_credits` | Balance is below the run cost. |
| `404` | `unknown_ref` / `not_found` | Unknown skill/action or route. |
| `503` | `admin_key_not_configured` | `ADMIN_KEY` is not set. |
| `500` | `internal_error` | Unexpected server error. |

---

## Credit system

Zoolibots uses a **double-entry style, append-only ledger** backed by Postgres.

```mermaid
sequenceDiagram
  participant C as CLI / MCP / HTTP
  participant Z as Zoolibots
  participant P as Postgres
  participant L as LLM

  C->>Z: run skill / action
  Z->>P: read effective price
  Z->>P: debit credits + append ledger
  P-->>Z: new balance
  Z->>L: system prompt + task
  L-->>Z: deliverable
  Z->>P: write usage event
  Z-->>C: output + balance
  Note over Z,P: failure → refund + error usage event
```

### Cost resolution

```text
DB pricing override
  > ACTION.md frontmatter credits
    > defaults (skill = 1 credit, action = 5 credits)
```

### Tables

| Table | Role |
|---|---|
| `credit_accounts` | Fast-read balance per user, kept in sync with the ledger. |
| `credit_ledger` | Append-only source of truth: `purchase`, `usage`, `refund`, `grant`, `adjustment`. |
| `usage_events` | Per-run audit trail: skill/action, credits charged, input summary, output, status. |
| `pricing` | Admin overrides keyed by `(kind, ref_id)`. |

### What a run costs

| Run | Credits |
|---|---:|
| Default skill | 1 |
| `ad-copy`, `draft-invoice`, `call-notes-analysis` | 1 |
| `outreach-sequence`, `product-listing` | 2 |
| `swot-analysis`, `google-business-posts` | 3 |
| `draft-proposal`, `social-publishing` | 5 |
| `business-plan-draft`, `lead-scraping`, `cash-flow-forecast` | 8 |
| `competitor-brief`, `sms-alerts`, `rank-tracking` | 4 |
| `review-monitoring`, `tender-alerts` | 6 |
| `whatsapp-broadcast`, `churn-radar` | 10 |
| `content-calendar` | 12 |
| `cold-email-campaign` | 15 |
| `growth-audit` | 25 |

### Guarantees

- **Atomic debit:** the account update only succeeds when `balance >= cost`.
- **Auditable:** every change is a ledger row; balances can be rebuilt from the ledger.
- **Refund-safe:** failed runs reverse the debit and record an error event.
- **Admin-controlled:** prices change without a deploy.
- **No negative balance:** enforced by both SQL and the debit transaction.

---

## AI providers

Zoolibots uses the **Vercel AI SDK** with first-class adapters for three providers.

| Provider | Environment variable | Default model | Setup |
|---|---|---|---|
| OpenAI | `OPENAI_API_KEY` | `gpt-4o-mini` | `zoolibots setup` → OpenAI |
| Anthropic | `ANTHROPIC_API_KEY` | `claude-sonnet-4-5` | `zoolibots setup` → Anthropic |
| Google | `GOOGLE_GENERATIVE_AI_API_KEY` | `gemini-2.0-flash` | `zoolibots setup` → Google |

- `AI_PROVIDER` pins the provider (`openai`, `anthropic`, or `google`).
- `AI_MODEL` overrides the default model globally.
- `--model <id>` overrides it for one CLI run.
- Provider defaults live in `src/cli/config.ts`; change them there or via environment variables.

---

## Integrations

Tier 2/3 actions detect which integration keys are configured and inject that context into the run. The master list of supported env keys:

<details>
<summary><strong>Email & lifecycle</strong></summary>

| Key | Provider |
|---|---|
| `BREVO_API_KEY` | Brevo |
| `RESEND_API_KEY` | Resend |
| `SMTP_HOST` | Any SMTP provider / Listmonk / Mailpit |

</details>

<details>
<summary><strong>WhatsApp, SMS & push</strong></summary>

| Key | Provider |
|---|---|
| `META_WHATSKEY` | Meta WhatsApp Cloud API |
| `WHATSAPP_TOKEN` | WhatsApp Business |
| `AI_SENSY_API_KEY` | AiSensy |
| `WATI_API_KEY` | WATI |
| `MSG91_AUTH_KEY` | MSG91 |
| `TWILIO_ACCOUNT_SID` | Twilio |
| `TEXTLOCAL_API_KEY` | Textlocal |

</details>

<details>
<summary><strong>Scraping, search & rank</strong></summary>

| Key | Provider |
|---|---|
| `APIFY_TOKEN` | Apify |
| `SERPAPI_KEY` | SerpAPI |
| `SCRAPINGDOG_API_KEY` | ScrapingDog |
| `DATAFORSEO_LOGIN` | DataForSEO |
| `SERPOSCOPE_URL` | Serposcope (self-hosted) |

</details>

<details>
<summary><strong>Social & local presence</strong></summary>

| Key | Provider |
|---|---|
| `POSTIZ_URL` | Postiz (self-hosted) |
| `BUFFER_API_KEY` | Buffer |
| `META_ACCESS_TOKEN` | Meta |
| `LINKEDIN_ACCESS_TOKEN` | LinkedIn |
| `GOOGLE_ACCESS_TOKEN` | Google |
| `GBP_ACCESS_TOKEN` | Google Business Profile |
| `OUTSCRAPER_API_KEY` | Outscraper |

</details>

<details>
<summary><strong>Analytics & platform</strong></summary>

| Key | Provider |
|---|---|
| `POSTHOG_API_KEY` | PostHog |
| `DATABASE_URL` | Postgres |
| `POSTGRES_URL` | Postgres (alias) |

</details>

> The integration layer is deliberately bring-your-own-key. Zoolibots never ships a shared production credential, and every provider remains swappable for a self-hosted alternative.

---

## Database schema

Migrations live in `db/migrations/` and are applied by `bun run db:setup` or `migrate()`.

| Table | Purpose |
|---|---|
| `schema_migrations` | Applied migration filenames. |
| `users` | Buyers, sellers, businesses, admins. |
| `api_keys` | SHA-256 hashed `zk_live_...` keys with revocation. |
| `credit_accounts` | One balance row per user. |
| `credit_ledger` | Append-only credit movements. |
| `usage_events` | Skill/action execution history. |
| `pricing` | Admin price overrides. |
| `animals` | Legacy wildlife-monitoring table from the original scaffold. |

### Migrations

| File | Contents |
|---|---|
| `001_init.sql` | Users, API keys, credit accounts, ledger, usage, pricing. |
| `002_animals.sql` | Early animal-tracking table retained for historical context. |

The schema uses `pgcrypto` for UUIDs, checks for valid enum-like values, and enforces `balance >= 0` at the database level.

---

## Project structure

```text
Zoolibots/
├── src/
│   ├── app.ts                 Hono API: catalog, credits, pricing, admin, MCP mount
│   ├── index.ts               Server bootstrap
│   ├── env.ts                 Project-root .env loader
│   ├── paths.ts               Root-aware path resolution for src and dist
│   ├── version.ts             Release version + build date
│   ├── cli/
│   │   ├── index.ts           Command surface and UX
│   │   ├── registry.ts        SKILL.md discovery + frontmatter parsing
│   │   ├── run.ts             AI SDK streaming + provider selection
│   │   ├── config.ts          Provider setup, .env persistence
│   │   └── ui.ts              ANSI banner, colors, layout
│   ├── actions/
│   │   ├── registry.ts        ACTION.md discovery + frontmatter parsing
│   │   └── runner.ts          Prompt assembly, skill references, integration status
│   ├── mcp/
│   │   └── server.ts          Stateless Streamable HTTP MCP server
│   ├── credits/
│   │   ├── auth.ts            Users, API keys, SHA-256 hashing
│   │   ├── ledger.ts          Balance, debit, grant, refund, usage
│   │   └── pricing.ts         Cost resolution + admin overrides
│   ├── db/
│   │   ├── client.ts          postgres.js pool + migration runner
│   │   └── setup.ts           Migrations + dev seed
│   └── ...                    Additional domain modules (legacy scaffold)
├── skills/                    66 SKILL.md files across 13 domains
├── actions/                   22 ACTION.md files across 3 tiers
├── db/migrations/             001_init.sql, 002_animals.sql
├── test/smoke.test.ts         Registry, health, catalog, auth tests
├── promo-video/
│   ├── remotion/              Remotion project (7 scenes, 1920×1080, 60fps)
│   ├── renders/               v2, v3, full, v4.1 + poster
│   ├── script/                Shot scripts and storyboards
│   ├── assets/                Logo, icons, brand assets
│   └── voiceover/             Voiceover scripts and takes
├── assets/readme-hero.svg     README hero banner
├── .github/workflows/ci.yml   Typecheck, test, build
├── .env.example               Environment template
├── AGENTS.md                  Agent operating doctrine + catalog index
└── LICENSE                    Apache License 2.0
```

> **Historical scaffold note:** the repository also retains the original wildlife-monitoring modules under `src/alerts`, `src/species`, `src/habitat`, `src/telemetry`, `src/sync`, and related folders. They are preserved for context but are outside the v4.1 typed build. The production surface is the business-operations platform described in this README.

---

## Tech stack

| Layer | Technology | Version |
|---|---|---|
| Runtime | Node.js | 24+ |
| Package manager / bundler / tests | Bun | 1.4.5 |
| Language | TypeScript | 5.9.3 |
| HTTP framework | Hono | 4.13.23 |
| Node adapter | `@hono/node-server` | 2.1.11 |
| MCP | `@modelcontextprotocol/sdk` | 1.32.2 |
| AI orchestration | Vercel AI SDK (`ai`) | 7.0.186 |
| AI providers | `@ai-sdk/openai`, `@ai-sdk/anthropic`, `@ai-sdk/google` | 4.0.x |
| Database | PostgreSQL | 16+ |
| DB client | `postgres` (postgres.js) | 4.2.0 |
| Validation | Zod | 4.6.7 |
| CLI styling | Custom ANSI toolkit | — |
| Video | Remotion + React | 4.x / 18.3.1 |
| CI | GitHub Actions | — |
| License | Apache License | 2.0 |

---

## Promo video pipeline

The launch film is **100% code-generated** in Remotion. No stock footage, no timeline editor, no assets to chase.

| Property | Value |
|---|---|
| Composition | `ZoolibotsPromo` |
| Runtime | 60.5 seconds |
| Resolution | 1920 × 1080 |
| Frame rate | 60 fps |
| Codec | H.264 / AAC |
| File size | 9.26 MB |
| Scenes | 7 |
| Voice | `edge-tts` · `en-US-AndrewNeural` · +6% |
| Music | “Digital Lemonade” — Kevin MacLeod (CC-BY 4.0) |
| Palette | Obsidian `#03050C`, cobalt `#1D63FF`, ice `#93C5FD`, silver `#E2E8F0` |

### Scene structure

| Scene | Beat |
|---|---|
| 1 | Hook — “Your business never sleeps. So should your team.” |
| 2 | The juggling problem — WhatsApp, Instagram, email, ads, a dozen tools. |
| 3 | The cloud machine — always on, never sleeps, handles everything. |
| 4 | Your team — marketing, sales, finance, and operations engineers. |
| 5 | Functionality — get found, win customers, invoice, advertise, watch cash flow. |
| 6 | Two plans — Starter and Scale. No hardware, no hiring, just results. |
| 7 | Outro — “One machine. One team. Your business, 24/7.” |

### Render it yourself

```bash
cd promo-video/remotion
bun install        # or npm install
bun run studio     # preview in Remotion Studio
bun run render     # write ../renders/zoolibots-full.mp4
```

### Video library

| Version | File | Length | Size |
|---|---|---:|---:|
| v4.1 launch film | [`zoolibots-v4-1min.mp4`](https://github.com/Meet6338-X/Zoolibots/releases/download/v4.1.0/zoolibots-v4-1min.mp4) | 60.5s | 9.26 MB |
| v3 buyer film | `promo-video/renders/zoolibots-v3.mp4` | 1:57 | 16.75 MB |
| v2 buyer film | `promo-video/renders/zoolibots-v2.mp4` | 2:05 | 20.50 MB |
| Full project film | `promo-video/renders/zoolibots-full.mp4` | 2:45 | 34.74 MB |

> Music attribution: *“Digital Lemonade” by Kevin MacLeod (incompetech.com), licensed under CC BY 4.0.*

---

## Build and quality

```bash
bun install          # install dependencies
bun run typecheck    # tsc --noEmit
bun test             # bun:test smoke suite
bun run build        # dist/index.js + dist/cli/index.js
bun run dev          # watch mode
bun run start        # Node start from TypeScript source
node dist/index.js   # run the compiled server
bun run db:setup     # migrations + dev seed
```

### Verified on 2026-12-14

| Check | Result |
|---|---|
| Typecheck | **PASS** — `tsc --noEmit`, TypeScript 5.9.3 |
| Tests | **7 pass, 0 fail**, 59 assertions |
| Build | **PASS** — `dist/index.js` 28.38 KB, `dist/cli/index.js` 22.90 KB |
| Server boot | **PASS** — `node dist/index.js` |
| `GET /health` | **200** — version 4.1.0, 66 skills, 22 actions |
| `GET /v1/catalog` | **200** — 66 skills, 22 actions, 13 domains, 3 tiers |
| Unauthorized credits | **401** — missing bearer key rejected |

> Database-backed routes require a reachable Postgres. Point `DATABASE_URL` at your instance and run `bun run db:setup` before exercising credits, pricing, or MCP runs.

### CI

`.github/workflows/ci.yml` runs on every push and pull request:

1. Checkout
2. Set up Bun
3. `bun install --frozen-lockfile`
4. `bun run typecheck`
5. `bun test`
6. `bun run build`

---

## Release 4.1.0

**Zoolibots v4.1** is the operator release: a complete business-operations catalog, a production HTTP surface, and a launch film that explains the product in sixty seconds.

- **66 skills** across 13 departments, including 10 animal personas.
- **22 actions** across three tiers, priced from 1 to 25 credits.
- **MCP server** with six tools over stateless Streamable HTTP.
- **Credit ledger** with atomic debits, refunds, usage events, and admin pricing.
- **Hono API** for health, catalog, credits, pricing, and administration.
- **Root-aware bundling** so skills, actions, migrations, and `.env` resolve correctly from `src/` and `dist/`.
- **CI** for typecheck, tests, and build.
- **v4.1 launch film** rendered in Remotion at 1080p60.

---

## Roadmap

| Status | Milestone |
|---|---|
| ✅ | 66-skill catalog across 13 domains. |
| ✅ | 22-action catalog across 3 tiers. |
| ✅ | CLI with streaming, model overrides, and `--save`. |
| ✅ | MCP server with six tools and credit metering. |
| ✅ | Postgres ledger, pricing, usage, and admin routes. |
| ✅ | v4.1 launch film. |
| 🚧 | Live Tier 2 provider clients (email, WhatsApp, scraping, social, SMS, reviews, rank). |
| 🚧 | Tier 3 orchestration with Inngest / Trigger.dev and PostHog. |
| 🚧 | Hosted dashboard for usage, pricing, and key management. |
| 🚧 | Documentation site (Mintlify or Nextra). |
| 🚧 | Published npm package and one-line installer. |

---

## Contributing

Zoolibots is built around small, composable artifacts. The best contributions are new skills, sharper actions, integration adapters, and tests.

### Add a skill

1. Create `skills/<domain>/<skill-name>/SKILL.md`.
2. Add frontmatter with `name` and a trigger-rich `description`.
3. Write the operating principles, workflow, and output standard.
4. Run `bun run cli list` to confirm it appears.
5. Add a test if the skill changes catalog counts or resolution behavior.

### Add an action

1. Create `actions/<tier>/<action-name>/ACTION.md`.
2. Add `name`, `tier`, `credits`, `requires`, and `status` frontmatter.
3. Define inputs, outputs, pipeline, and definition of done.
4. Reference existing skills as `skills/<domain>/<name>`.
5. Run `bun run cli actions` and `bun run typecheck`.

### Before opening a PR

```bash
bun run typecheck
bun test
bun run build
```

- Keep changes surgical and consistent with existing patterns.
- Do not commit `.env`, keys, tokens, or generated `outputs/`.
- Include the user-visible behavior change in the PR description.
- For UI or documentation changes, include a screenshot or rendered snippet.

---

## Security

- **API keys** are generated as `zk_live_<random>` and stored as SHA-256 hashes. Raw keys are shown once.
- **User auth** uses Bearer tokens; revoked keys fail immediately.
- **Admin auth** uses `X-Admin-Key` with a timing-safe comparison.
- **Input validation** uses Zod at every HTTP boundary.
- **SQL** uses postgres.js tagged templates (parameterized queries).
- **Credits** are debited atomically and cannot go negative.
- **Secrets** live in `.env`, which is gitignored. `.env.example` contains only placeholders.
- **Least privilege:** Tier 2/3 integrations are bring-your-own-key; no shared production credentials ship with the repo.

To report a vulnerability, open a **private security advisory** on GitHub rather than a public issue.

---

## License

Zoolibots is released under the **Apache License 2.0**. See [LICENSE](LICENSE) for the full text.

```text
Apache License, Version 2.0
```

---

## Acknowledgements

- [Hono](https://hono.dev/) for a fast, standards-based HTTP layer.
- [Vercel AI SDK](https://sdk.vercel.ai/) for provider-agnostic streaming.
- [Model Context Protocol](https://modelcontextprotocol.io/) for the tool interface.
- [postgres.js](https://github.com/porsager/postgres) for a clean Postgres client.
- [Zod](https://zod.dev/) for boundary validation.
- [Remotion](https://www.remotion.dev/) for code-defined video.
- [edge-tts](https://github.com/rany2/edge-tts) for the launch-film voice.
- [Kevin MacLeod](https://incompetech.com/) for “Digital Lemonade” (CC-BY 4.0).
- [Inter](https://rsms.me/inter/) for the type system.

---

<p align="center">
  <strong>Zoolibots</strong><br />
  Market. Sell. Get paid. Run the business.<br />
  One command. One balance. One operating system.
</p>

<p align="center">
  <sub>Built for operators who refuse to stay small.</sub>
</p>
