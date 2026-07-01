---
name: cold-email-campaign
tier: 2
credits: 15
requires: [llm, email-provider, lead-list]
status: spec
---

# Action: Cold Email Campaign

**Tier**: 2 — LLM + email API | **Credits**: 15 per campaign (100 leads)

## Purpose
End-to-end cold outreach: lead list → personalized sequences → send → track opens/replies → follow-up.

## Pipeline
1. **Ingest leads**: CSV/Google Sheet/Postgres `leads` table (name, email, company, trigger)
2. **Enrich** (optional): find missing emails via Hunter.io free tier (25/mo) or scrape site
3. **Generate**: `outreach-sequence` action personalizes per lead using trigger data
4. **Warmup check**: verify domain reputation, SPF/DKF/DMARC records set
5. **Send**: drip schedule (day 0/3/7/14) via email provider
6. **Track**: opens, clicks, replies — pixel + webhook
7. **Reply handling**: positive reply → notify human + draft response; bounce → suppress
8. **Report**: campaign stats to Postgres `campaigns` table

## Free APIs / self-hosted (pick one)
- **Brevo (Sendinblue)**: 300 emails/day free — best free tier for cold outreach
- **Resend**: 100/day, 3k/mo free — dev-friendly API
- **Listmonk** (self-hosted): unlimited sends, full control, open-source — needs own SMTP
- **SMTP relay**: Brevo free SMTP, SMTP2GO free (1000/mo), or Gmail SMTP (500/day limit, not for cold)
- **Email verification**: `email-validator` npm (syntax/disposable check, free); MillionVerifier free 100/day
- **Tracking**: Listmonk has built-in analytics; or self-hosted **Matomo** (free analytics)

## Compliance (must-have)
- CAN-SPAM/GDPR/India DPDP: unsubscribe link in every email, honor opt-outs instantly
- Sending limits: new domain <50/day, warm up over 2–4 weeks
- Never buy lists — scrape or opt-in only (deliverability dies otherwise)

## Postgres tables
`leads`, `campaigns`, `campaign_sends` (per-lead status), `email_events` (open/click/bounce/reply)
