---
name: review-monitoring
tier: 2
credits: 6
requires: [scraper-or-api]
status: spec
---

# Action: Review Monitoring & Response

**Tier**: 2 — scraping/APIs + LLM | **Credits**: 6 per 50 reviews processed

## Pipeline
1. **Poll**: scheduled scrape/API fetch of Google reviews, Trustpilot, JustDial, marketplace reviews
2. **Detect new**: diff vs. Postgres `reviews_seen` table (review_id hash)
3. **Classify**: LLM scores sentiment + extracts issues/themes
4. **Draft response**: per `review-management` skill — personalized, professional, offers resolution for negatives
5. **Alert owner**: negative review (<3★) → instant notification (ntfy/email/WhatsApp)
6. **Approve & post**: response via API where supported, or manual copy-paste
7. **Analytics**: rating trend, response rate, theme frequency

## Free APIs / self-hosted (pick one)
- **GBP API**: free — Google reviews read + respond programmatically (best source)
- **Apify Google Maps Scraper**: free tier — reviews, ratings, review text for any business
- **changedetection.io** (self-hosted): monitor review page HTML for changes — crude but free
- **Outscraper**: Google reviews API, free trial 500 reviews
- **Trustpilot API**: free for own business profile
- **JustDial/marketplace**: no public API — scrape or manual
- **Notification**: ntfy (self-hosted) or Telegram Bot API (free) for instant alerts

## Postgres tables
`review_sources` (platform, business_id, location), `reviews` (platform_review_id, rating, text, author, date, response_text), `review_alerts`
