---
name: ad-copy
tier: 1
credits: 1
requires: [llm]
status: spec
---

# Action: Ad Copy Generation

**Tier**: 1 — LLM only | **Credits**: 1 per batch (10 variants)

## Purpose
Generate ad copy variants for Google Ads / Meta / LinkedIn campaigns.

## Inputs
- `product` — offer, audience, price point, differentiator
- `platform` — google-search | meta-feed | linkedin | youtube
- `variants` — count (default 10)
- `constraints` — char limits, claims policy, tone

## Output
- Per variant: headline(s), description(s), display URL path, CTA
- Asset suggestions: image concepts, video hooks
- Compliance check: no unverifiable claims, no trademark abuse

## Process
1. Load `skills/marketing/paid-ads` + `skills/marketing/copywriting`
2. LLM generates N variants with distinct angles (pain, outcome, social proof, urgency)
3. Score variants on specificity/clarity; flag risky claims

## Free APIs / self-hosted
- **Google Ads API**: free access (developer token required) for direct campaign management later
- **Meta Marketing API**: free for own ad accounts
- **Approval workflow**: Postgres `ad_variants` table → human picks winners → export CSV for manual upload

## Notes
Feeds `paid-ads` skill strategy; actual spend management is Tier 2/3.
