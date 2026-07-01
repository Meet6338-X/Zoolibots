---
name: growth-audit
tier: 3
credits: 25
requires: [postgres, llm, tier-2-data]
status: spec
---

# Action: Growth Audit

**Tier**: 3 — LLM + Postgres + Tier 2 data | **Credits**: 25 per audit

## Purpose
Comprehensive business health check — scores across all growth dimensions, prioritized action plan.

## Data sources (assembled automatically)
- GBP data: rating, review count, search queries, calls/directions (`google-business-posts`)
- Review sentiment themes (`review-monitoring`)
- Search rankings (`rank-tracking`)
- Social presence/activity (`social-publishing` metrics)
- Website/landing performance (PostHog analytics — already in stack)
- Financial snapshot: invoices, cash flow (`draft-invoice`, `cash-flow-forecast`)
- Competitor positions (`competitor-brief`)

## Scoring model
Each dimension scored 0–100 with sub-metrics:

| Dimension | Weight | Key metrics |
|-----------|--------|-------------|
| Discoverability | 25% | GBP completeness, rankings, local pack presence |
| Reputation | 20% | Rating, review velocity, response rate, sentiment |
| Conversion | 20% | Traffic→lead rate, page speed, CTA clarity |
| Engagement | 15% | Social activity, content cadence, email list health |
| Financial health | 10% | Cash runway, invoice aging, margin trend |
| Competitive position | 10% | Share of voice vs. competitors |

## Output
- Overall score + per-dimension breakdown with evidence
- Top 5 priority actions ranked by impact/effort
- 90-day improvement roadmap
- Benchmark comparison vs. similar businesses (anonymized cohort)

## Process
1. Aggregate data from Postgres tables + live API pulls
2. LLM synthesizes findings into scored report (loads `skills/strategy/swot-positioning`, `owl`, domain skills)
3. Store audit in Postgres `audits` table; diff vs. previous audit for progress tracking
4. Generate shareable PDF report

## Free APIs / self-hosted
- **PostHog** (already in stack): product analytics, session replay, feature flags — free 1M events/mo
- **Postgres**: all aggregated data
- **PDF**: `pdfmake`/Puppeteer
- **Scheduling**: Inngest cron (free tier) — monthly auto-audit

## Postgres tables
`audits`, `audit_scores` (dimension, score, evidence JSONB), `audit_actions` (action, priority, status)
