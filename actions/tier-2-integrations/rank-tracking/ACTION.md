---
name: rank-tracking
tier: 2
credits: 4
requires: [serp-api]
status: spec
---

# Action: Keyword Rank Tracking

**Tier**: 2 — SERP APIs | **Credits**: 4 per 100 keyword-checks

## Purpose
Track Google search positions for target keywords over time — measure SEO progress.

## Pipeline
1. **Keyword set**: from `seo-content` + `local-seo` skills — branded, service, local keywords
2. **Check**: scheduled SERP queries → extract position of target domain
3. **Store**: Postgres `rank_history` (keyword, date, position, url, serp_features)
4. **Analyze**: trend lines, winning/losing keywords, SERP feature presence (maps pack, PAA, featured snippet)
5. **Report**: weekly digest + alerts on big movements (±5 positions)

## Free APIs / self-hosted (pick one)
- **SerpAPI**: 100 searches/mo free — Google organic + maps results, structured JSON
- **Serposcope** (self-hosted): free rank tracker — keyword positions, scheduled checks, dashboards — best free option
- **DataForSEO**: free sandbox + cheap pricing (~$0.0006/SERP) — cheapest at scale
- **Scrapingdog**: 1000 free credits
- **Self-built**: Playwright + Google search scraping (fragile, captcha-prone — last resort)
- **Google Search Console API**: free — real impression/click/position data for YOUR site (better than rank guessing!)

## Best practice
Use Search Console API as primary source (real data, free, unlimited) + SerpAPI/SERposcope for competitor tracking.

## Postgres tables
`tracked_keywords`, `rank_history`, `serp_features` (who owns the SERP: maps, ads, PAA)
