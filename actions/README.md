# Zoolibots Actions

Executable capabilities — things the system **does**, not just advises. Each action is an `ACTION.md` spec: inputs, outputs, pipeline, free/self-hosted APIs, credit cost.

Skills teach the *how*; actions *do the work*. Actions can invoke skills as system prompts.

## Tier structure

| Tier | What it needs | Build order |
|------|---------------|-------------|
| **1 — LLM only** | AI provider key | Ship first — works today |
| **2 — LLM + APIs** | External service accounts (all free tiers) | Next — biggest user value |
| **3 — Platform** | Postgres + workflow engine + Tier 2 data | The subscription product |

## Tier 1 — LLM-only actions (9)

Run with just `PROVIDER_API_KEY`. Each maps to a skill for prompting.

| Action | Credits | Skills used | Output |
|--------|---------|-------------|--------|
| `outreach-sequence` | 2 | outreach-sequences | Cold email/DM/WA sequence |
| `draft-proposal` | 5 | proposals-quoting, copywriting | Client proposal PDF |
| `ad-copy` | 1 | paid-ads, copywriting | Ad variants per platform |
| `product-listing` | 2 | marketplace-listings, product-content | Marketplace listing |
| `draft-invoice` | 1 | invoicing, bookkeeping | GST invoice + PDF |
| `call-notes-analysis` | 1 | negotiation-support | CRM-ready structured notes |
| `swot-analysis` | 3 | swot-positioning, owl | SWOT + priority actions |
| `business-plan-draft` | 8 | business-plan, the-unicorn | Full business plan |
| `competitor-brief` | 4 | competitive-analysis, owl | Competitor teardown |

## Tier 2 — API-integrated actions (8)

Each lists free-tier APIs + self-hosted alternatives in its ACTION.md.

| Action | Credits | Primary free/self-hosted tools | Purpose |
|--------|---------|-------------------------------|---------|
| `cold-email-campaign` | 15 | **Brevo** (300/day free), **Listmonk** (self-hosted), Resend | End-to-end cold outreach |
| `whatsapp-broadcast` | 10 | **Meta Cloud API** (free tier), **AiSensy** (free tier), **WAHA/Evolution** (self-hosted), Telegram Bot | WhatsApp campaigns |
| `lead-scraping` | 8 | **Apify** ($5/mo free), SerpAPI (100/mo), **Crawl4AI**, Playwright MCP | Find prospects |
| `social-publishing` | 5 | **Postiz** (self-hosted), Buffer free, Meta/LinkedIn/YouTube APIs | Post everywhere |
| `google-business-posts` | 3 | **GBP API** (free), Places API ($200/mo credit) | GBP automation |
| `sms-alerts` | 4 | **MSG91** (India, ~₹0.11/SMS), **Jasmin/PlaySMS** (self-hosted), ntfy | Transactional SMS |
| `review-monitoring` | 6 | **GBP API**, **Apify** Maps scraper, changedetection.io | Review alerts + responses |
| `rank-tracking` | 4 | **Serposcope** (self-hosted), SerpAPI, **Search Console API** (free) | SEO rank tracking |

## Tier 3 — Platform actions (5)

Need Postgres schema + Inngest cron + Tier 2 data feeds.

| Action | Credits | Combines | Output |
|--------|---------|----------|--------|
| `growth-audit` | 25 | All Tier 2 data + PostHog | Scored health report + 90-day plan |
| `churn-radar` | 10 | Postgres + PostHog usage data | At-risk customers + win-back drafts |
| `cash-flow-forecast` | 8 | Invoices + expenses + payment history | 13-week forecast + alerts |
| `content-calendar` | 12 | LLM + social-publishing | Month of cross-platform content |
| `tender-alerts` | 6 | Tender scraping + business profile | Matched tenders + bid/no-bid |

## The free/self-hosted stack (master list)

### Workflow & orchestration
- **Inngest** — cron jobs, event-driven workflows (free tier)
- **Trigger.dev** — alternative job runner (free tier)
- **n8n** — self-hosted workflow automation (connect everything)
- **Activepieces** — open-source Zapier alternative

### Marketing & comms
- **Listmonk** — self-hosted newsletter/email campaigns
- **Postiz** — self-hosted social media scheduler (all platforms)
- **Brevo** — 300 emails/day free API + SMTP
- **Resend** — 100 emails/day free API
- **Mailhog/Mailpit** — local SMTP testing

### WhatsApp & messaging
- **Meta WhatsApp Cloud API** — official, free service convos
- **AiSensy / Interakt** — India-friendly BSPs with free tiers
- **WAHA / Evolution API** — self-hosted WhatsApp gateways (unofficial, ban risk)
- **Telegram Bot API** — completely free
- **ntfy** — self-hosted push notifications
- **Jasmin / PlaySMS** — self-hosted SMS gateways (need GSM modem)

### Data & scraping
- **Apify** — $5/mo free credit, ready-made scrapers
- **SerpAPI** — 100 searches/mo free
- **Crawl4AI / ScrapeGraphAI** — self-hosted LLM-friendly scrapers
- **Playwright MCP** — already configured, browser automation
- **changedetection.io** — self-hosted page change monitoring

### Search & analytics
- **Typesense / Meilisearch** — self-hosted search engines
- **PostHog** — product analytics, session replay, flags (free 1M events/mo)
- **Serposcope** — self-hosted rank tracker
- **Google Search Console API** — free, real search data
- **Matomo** — self-hosted web analytics (alternative to PostHog)

### Business ops (self-hosted)
- **Invoice Ninja / Crater** — invoicing + payments
- **Dolibarr** — CRM/ERP for SMB
- **ERPNext** — full ERP (heavier)
- **Chatwoot** — customer support/helpdesk
- **Cal.com** — appointment scheduling
- **Documenso** — e-signatures
- **Actual Budget** — finance/expense tracking
- **Paperless-ngx** — document management
- **Uptime Kuma** — monitoring

### AI/ML (free/self-hosted)
- **Whisper** (faster-whisper/whisper.cpp) — local transcription
- **Groq Whisper API** — free fast transcription
- **Ollama** — self-hosted LLMs (for non-critical tasks, zero API cost)

## Credit model

```
credit_cost = base_action_cost + (llm_tokens × token_rate) + (api_calls × api_rate)

Examples:
  outreach-sequence:    2 credits  (1 LLM call)
  cold-email-campaign: 15 credits  (LLM gen + sends + tracking)
  growth-audit:        25 credits  (multi-source aggregation + heavy LLM)
```

- Credits stored in Postgres `credit_ledger` (append-only)
- Tier gating: Tier 1 actions available on free plan; Tier 2 on paid; Tier 3 on business plan
- Every action logs to `usage_events` for billing analytics

## Build order

1. **Phase A** (now): Tier 1 actions via CLI — `zoolibots <action>` alongside skills
2. **Phase B**: Tier 2 with 2 integrations first — `cold-email-campaign` (Brevo) + `whatsapp-broadcast` (AiSensy) — highest India demand
3. **Phase C**: Postgres schema + credit system + Inngest → Tier 3 actions + MCP server exposure
