---
name: competitor-brief
tier: 1
credits: 4
requires: [llm]
status: spec
---

# Action: Competitor Brief

**Tier**: 1 — LLM only (enriched by Tier 2 scraping later) | **Credits**: 4 per competitor

## Purpose
Deep-dive analysis of a competitor: positioning, pricing, strengths/weaknesses, threat level, counter-strategy.

## Inputs
- `competitor` — name, URL (optional), industry
- `our_business` — what we do, our differentiators (for comparison)

## Output
- Company snapshot: what they do, who they serve, how they make money
- Positioning map: where they sit vs. us vs. alternatives
- Strengths/weaknesses with evidence
- Pricing/model analysis (if visible)
- Threat assessment: high/medium/low + why
- Counter-strategy: 3 specific moves to differentiate or compete
- Monitoring hooks: what to track (pricing changes, new features, reviews)

## Process
1. Load `skills/marketing/competitive-analysis` + `skills/strategy/owl`
2. If URL provided: Tier 2 `lead-scraping`/`fetch` enriches with real site data first
3. LLM synthesizes into brief

## Free APIs / self-hosted
- **Site scraping**: `fetch` MCP server (already configured), `firecrawl` self-hosted, `changedetection.io` for monitoring
- **Reviews data**: Apify Google Maps scraper (free tier) for competitor reviews/ratings
- **Storage**: Postgres `competitor_briefs` table, refreshable

## Notes
Feeds `swot-analysis` opportunities/threats and `business-plan-draft` market section.
