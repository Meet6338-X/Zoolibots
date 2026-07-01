---
name: churn-radar
tier: 3
credits: 10
requires: [postgres, llm]
status: spec
---

# Action: Churn Radar

**Tier**: 3 — Postgres + LLM | **Credits**: 10 per scan (all customers)

## Purpose
Detect at-risk customers BEFORE they churn — score every customer, flag risks, draft win-back actions.

## Signals (from Postgres data)
- **Usage decay**: login/activity frequency declining (product analytics via PostHog)
- **Payment issues**: failed payments, overdue invoices, downgrade signals
- **Engagement drop**: email opens declining, support tickets increasing
- **Sentiment**: negative review, complaint keywords in messages, NPS detractor
- **Lifecycle**: contract renewal approaching + no expansion activity
- **Competitive**: mentioned competitor in support conversation

## Churn score model
```
churn_score = weighted sum of signals:
  usage_decay (30%) + payment_risk (25%) + engagement_drop (20%)
  + sentiment_negative (15%) + lifecycle_risk (10%)
```
Score 0–100; >60 = at-risk, >80 = critical.

## Output
- Risk-ranked customer list with score + top contributing signals
- Per-customer: likely churn reason hypothesis + recommended action
- Draft win-back message (email/WhatsApp) personalized to signals
- Alert digest for account manager

## Process
1. Nightly Inngest cron scans all customers → computes churn_score
2. LLM explains top signals per at-risk customer (human-readable reasoning)
3. Drafts intervention per `retention-churn` skill playbooks
4. Posts to dashboard + sends alerts for critical accounts

## Free APIs / self-hosted
- **PostHog**: user activity events (free tier)
- **Postgres**: customers, orders, invoices, tickets tables
- **Inngest**: scheduled jobs (free tier)
- **Chatwoot** (self-hosted): support ticket data source
- **ntfy/Telegram**: instant alerts to account managers

## Postgres tables
`customers`, `customer_signals` (type, value, observed_at), `churn_scores` (customer_id, score, factors JSONB, computed_at), `churn_actions`
