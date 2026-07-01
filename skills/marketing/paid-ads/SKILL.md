---
name: paid-ads
description: Paid advertising management — Google Ads, Meta Ads, campaign structure, targeting, budgets, creative testing, ROAS optimization. Use when running or planning paid campaigns.
---

# Paid Ads Management

## Campaign Architecture (Google Ads)
- **Structure**: Campaign → Ad Groups → Keywords/Ads. Each ad group = one tight theme.
- **Match types**: Start with phrase match, add exact for proven terms. Broad match only with smart bidding + conversion tracking.
- **Negative keywords**: critical from day 1. Build a shared negative list (jobs, free, DIY, etc.).
- **Ad copy**: 3+ responsive search ads per ad group, include keywords in headlines, every extension filled (sitelinks, callouts, structured snippets).
- **Conversion tracking**: set up BEFORE spending. Import from GA4 or tag directly. Without it, you're optimizing blind.

## Meta Ads Structure
- **Campaign** → **Ad Set** (targeting + budget) → **Ad** (creative).
- Advantage+ shopping campaigns for e-commerce; manual for lead gen.
- Creative is 80% of performance: test hooks, formats (static, video, carousel), UGC-style vs. polished.
- Pixel + Conversions API both required; verify events firing.

## Budget Rules
- Start: enough to get statistically meaningful data — typically $30–50/day minimum per platform for testing.
- Don't spread thin: 3 platforms × $30/day < 1 platform × $90/day for learning.
- 70/20/10 split: 70% proven campaigns, 20% scaling winners, 10% experimental.
- Never change budget >20% at once — resets learning phase.

## Targeting
- Start narrow, expand if needed. Broad targeting + good creative often beats hyper-specific.
- Build lookalikes from converters (not all customers).
- Exclude existing customers for acquisition campaigns.
- Local businesses: radius targeting around physical location, demographic overlays.

## Creative Testing
- Test ONE variable at a time: hook, format, CTA, offer.
- Kill losers fast (after ~1,000 impressions or $50 spend without results), scale winners.
- UGC-style ads outperforms polished for most SMBs.
- Refresh creative every 2–4 weeks — ad fatigue is real.

## Metrics & Optimization
- **ROAS** = revenue / ad spend. Break-even ROAS = 1 / margin%. Aim 2–3x break-even.
- **CPA** vs. customer LTV: if LTV:CAC < 3:1, fix the funnel before scaling spend.
- **Quality Score/Relevance**: low QS = you're paying more for worse positions. Fix landing page + ad copy match.
- Weekly review: search terms report (Google), placement report (Meta), frequency, CTR trends.

## Common Mistakes
- Driving traffic to homepage instead of dedicated landing page
- Optimizing for clicks instead of conversions
- No negative keyword list
- Changing everything at once and not knowing what worked
- Quitting during learning phase (needs ~50 conversions to stabilize)
