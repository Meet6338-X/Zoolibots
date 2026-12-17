# 01 · The truth about Zoolibots v4.1

[← Brain map](README.md) · Next: [02 Problem bank](02-problem-bank.md)

All repo facts below were checked against the code on 2026-12-17. Raw evidence is in [`.team/results/filling.md`](../../.team/results/filling.md), section A.

## What exists

| Layer | Reality |
|---|---|
| Skills | 66 markdown prompts (~36,800 words) of generic best-practice advice. Example: `skills/finance/invoicing/SKILL.md` covers Net 30 terms, a 1.5% late fee and a reminder cadence |
| Actions | 22 specs, **all `status: spec`**. A run sends ACTION.md + SKILL.md text to an LLM as a system prompt (`src/actions/runner.ts`). Tier 2/3 actions only check whether env keys exist |
| CLI / MCP / API | Working. 6 MCP tools and 11 HTTP routes (`src/app.ts`, `src/mcp/server.ts`) |
| Credit ledger | The strongest part. Append-only, idempotent, refunds on failure, 22 passing tests (`docs/zoolibots-10of10.md`) |
| Live code | **17 of 480** files in `src/` are reachable from the entry points: 1,394 lines |
| Dead code | **413 date-stamped stub files** (`src/billing/billing-20260829-3.ts`, `src/habitat/*`, `src/species/*`) plus zoo "animal" CRUD in `src/actions/*-animal.ts`. Nothing imports them |
| History | 490 commits dated 2026-07-01 to 2026-12-16, many one-word ("Robust", "Fast"). GitHub shows the repo created 2026-12-01 |
| Traction | 0 stars, 0 forks (`gh repo view`) |
| Missing | Signup, payment gateway, scheduler, stored business data, any live integration, any UI |

Hanlon's razor: the stubs and backdated history are more likely scaffolding experiments than deception. Anyone who opens the repo will still read them as padding, so they hurt trust.

## 5 Whys: "too simple, nobody pays day one"

1. **Why won't anyone pay?** The output is text that a free chatbot also produces.
2. **Why only text?** No action touches the systems where the work happens: Tally, the GST portal, WhatsApp, courier panels, Shopify.
3. **Why not?** The effort went into breadth (66 skills, 22 specs, 413 stubs) instead of depth on one workflow and its data.
4. **Why breadth?** The product started from "a company in a box" (README), not from one buyer's frequent, painful job. The project's own playbook warns against this: "One indispensable feature beats ten adequate ones" (`skills/startups/the-unicorn/SKILL.md`).
5. **Why no buyer?** The repo and docs record no customer conversations and no pre-sales.

**Root cause you can act on:** pick one buyer and one rupee outcome, and sell it before building.

## First principles: what a business pays for

A small business pays for one of three things, and only when it can see the amount:

1. **Time saved** that it currently pays a salary for. Example: a ₹3.36–3.6L/yr accounts job that includes 2B reconciliation ([job posting](https://www.simplyhired.co.in/job/ViUwultSti4M_CUOZOPU0vMsAlR5-mH8d14TQX9I8AZeGi9Wacha4g)).
2. **Money recovered or gained**: credit not claimed, overcharges, overdue invoices.
3. **Risk removed**: penalties, blocked input tax credit, missed deadlines.

Advice and drafts rank below all three. The buyer still does the work, and free tools give the same text.

## Which of today's assets map to money

| Asset | Maps to | Verdict |
|---|---|---|
| `finance/tax-prep`, `finance/bookkeeping`, `finance/invoicing` skills | Time saved + risk removed (GST recon, ITC follow-up) | **Keep: core of the chosen bet** |
| Credit ledger (idempotent, refunds) | Trust: answers the top refund complaint in Indian SaaS reviews ([02](02-problem-bank.md), [03](03-competitors.md)) | **Keep: billing engine** |
| MCP server + CLI | A CA's AI assistant can query ITC at risk; batch runs over folders of client files | **Keep: differentiator** |
| `tier-3-platform/cash-flow-forecast`, `draft-invoice` | Money gained (receivables) | Keep for phase 3 |
| `tier-3-platform/tender-alerts` | Money gained (GeM bids) | Park (see bet notes in [04](04-bets.md)) |
| `ecommerce/fulfillment`, `marketplace-listings` | Money recovered (RTO, settlements) | Park: pivot target |
| 10 animal personas, `business-plan-draft`, `swot-analysis`, `ad-copy`, `competitor-brief` | Advice only | **No direct money. Move to a "library" section** |
| `whatsapp-commerce`, `support-triage` | Overlaps Meta's free Business AI ([Meta, May 2026](https://about.fb.com/news/2026/05/introducing-business-ai-on-whatsapp-for-small-businesses-in-india/)) | Do not build a FAQ bot |
| 413 stub files, animal CRUD | Nothing | **Delete (owner approval)** |

## Inversion: how to guarantee ₹0

Each of these keeps Zoolibots at zero revenue. Every plan doc reverses one of them.

- Add more skills.
- Price per advice run.
- Never store the customer's data.
- Make users wire up five API keys.
- Sell to "all businesses".
- Leave padding in the repo.
