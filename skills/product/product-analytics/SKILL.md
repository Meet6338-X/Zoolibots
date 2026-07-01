---
name: product-analytics
description: Product analytics and metrics — event tracking, funnels, retention analysis, cohort analysis, A/B testing, north star metrics, dashboards. Use when setting up analytics, defining metrics, or analyzing product performance.
---

# Product Analytics & Metrics

## North Star Metric
One metric that captures core value delivery. Examples:
- Airbnb: nights booked
- Spotify: time listening
- ClassPass: reservations per person
- Your product: [the action that = value received]

**Test**: does this metric touch every key business indicator? If improving it improves retention, revenue, and growth — it's your North Star.

## Key Metric Categories

### Acquisition
- Signups, activation rate, CAC by channel
- Traffic sources, conversion rates by source

### Activation (aha moment)
- Time to first value
- % completing key action within X days
- Onboarding completion rate

### Engagement
- DAU/WAU/MAU (daily/weekly/monthly active users)
- Session frequency, session duration
- Feature usage distribution (power law — few features get most use)

### Retention
- Day 1/7/30 retention
- Cohort retention curves (do users come back?)
- Churn rate (logo + revenue)
- Net Revenue Retention (NRR)

### Revenue
- MRR/ARR, ARPU/ARPPU
- LTV, LTV:CAC ratio
- Expansion revenue, upsell rate

## Funnel Analysis
- Map the critical path: signup → onboarding → first value → repeat use → pay.
- Identify biggest drop-off point — that's your bottleneck.
- Don't optimize step 5 when step 2 loses 80% of users.

## Cohort Analysis
- Group users by signup date/week/month.
- Track retention/behavior over time.
- Questions answered: "Are newer cohorts retaining better than older?" "Which acquisition channel has best retention?"
- If cohorts aren't improving, product/market fit issues persist.

## A/B Testing
- **Hypothesis**: "Changing X will improve Y because Z."
- **Sample size**: enough for statistical significance (use calculator).
- **Duration**: full business cycles (weekly patterns, not just days).
- **One variable**: test one change at a time.
- **Guardrail metrics**: watch for unintended negative effects.
- **Don't peek**: decide sample size upfront, don't stop early on "winner."

## Event Tracking Plan
Define events for:
- **User actions**: signup, login, feature use, purchase, share
- **System events**: error, page load, API call, payment failure
- **Attributes**: user ID, plan, source, device, location

**Naming convention**: object_action (e.g., `project_created`, `invoice_paid`)

## Tools
- **Product analytics**: Mixpanel, Amplitude, Heap, PostHog (open source), Plausible
- **Web analytics**: Google Analytics 4, Plausible, Fathom
- **Session recording**: Hotjar, FullStory, Microsoft Clarity (free)
- **A/B testing**: Optimizely, VWO, LaunchDarkly, PostHog
- **Dashboards**: Looker, Tableau, Metabase, Google Data Studio

## Common Mistakes
- Tracking vanity metrics (pageviews) instead of value metrics (tasks completed)
- No event taxonomy — inconsistent naming = useless data
- Analyzing without acting on insights
- Ignoring small sample sizes (conclusions from 20 users)
- Not segmenting (overall metrics hide problems in specific cohorts)
- Dashboard overload — if everyone can't tell you the 3 key numbers, you have too many
