---
name: tender-alerts
tier: 3
credits: 6
requires: [postgres, llm, scraper]
status: spec
---

# Action: Tender Alert & Matching

**Tier**: 3 — Postgres + LLM + scraping | **Credits**: 6 per weekly digest

## Purpose
Monitor government/enterprise tender portals → match to business capabilities → alert with bid/no-bid recommendation.

## Data sources (free)
- **CPPP** (eprocure.gov.in): all central govt tenders — scrape/search
- **GeM** (gem.gov.in): govt e-marketplace opportunities
- **State e-procurement portals**: state-specific tender sites
- **PSU portals**: individual PSU tender pages
- **Tender aggregation**: TenderTiger, IndiaMART tenders, Tender247 (scrape or RSS)

## Pipeline
1. **Profile**: business capabilities, certifications, turnover, experience, categories (from `businesses` table)
2. **Scrape**: daily/weekly crawl of tender portals → Postgres `tenders` table
3. **Match**: LLM compares tender requirements vs. business profile → relevance score 0–100
4. **Filter**: only alert on score >60 (configurable threshold)
5. **Analyze**: eligibility check (mandatory criteria), competition estimate, deadline urgency
6. **Alert**: digest email/WhatsApp/Telegram with top matches + bid/no-bid recommendation
7. **Track**: bid status, win/loss, reasons — feeds back into matching accuracy

## Match scoring criteria
- Category/product fit (40%)
- Eligibility: turnover, experience, certifications (30%)
- Geographic feasibility (10%)
- Deadline feasibility (10%)
- Competitive advantage signals (10%)

## Output
- Weekly digest: top 5–10 matched tenders
- Per tender: title, authority, value, deadline, eligibility verdict, recommended action (bid/skip/watch), key requirements
- One-click: "Start bid preparation" → feeds `tender-bidding` skill workflow

## Free APIs / self-hosted
- **Scraping**: Crawl4AI/ScrapeGraphAI (self-hosted), Apify free tier, Playwright MCP
- **RSS**: some portals offer RSS feeds — free
- **Alerts**: Telegram Bot API (free), email via Brevo free tier, ntfy self-hosted
- **Inngest cron**: scheduled scraping jobs (free tier)
- **Postgres**: `tenders`, `tender_matches`, `business_capabilities` tables

## Postgres tables
`tenders` (portal, id, title, authority, value, deadline, category, raw JSONB), `tender_matches` (tender_id, business_id, score, eligibility, status), `bid_history`
