---
name: outreach-sequence
tier: 1
credits: 2
requires: [llm]
status: spec
---

# Action: Outreach Sequence

**Tier**: 1 — LLM only | **Credits**: 2 per generation

## Purpose
Generate a personalized cold outreach sequence (email/DM/WhatsApp) for a prospect or segment.

## Inputs
- `prospect` — name, role, company, observed trigger (funding, hiring, new location)
- `offer` — product/service, core value prop, proof point
- `channel` — email | dm | whatsapp
- `tone` — formal | peer | founder-to-founder

## Output
- 3–5 touch sequence: subject lines, body copy, spacing (day 0/3/7/14), breakup email
- Personalization tokens mapped to real prospect data

## Process
1. Load `skills/sales/outreach-sequences` as system prompt
2. LLM generates sequence grounded in prospect trigger + offer
3. Validate: no spam triggers, <120 words/email, single CTA per touch

## Free APIs / self-hosted
- None required (LLM only). Optional: `hunter.io` free tier (25 searches/mo) for email finding; `prospeo` free tier.
- Preview/test sends via `listmonk` (self-hosted) or Mailhog (local SMTP catcher).

## Notes
Pairs with `cold-email-campaign` (Tier 2) which actually sends it.
