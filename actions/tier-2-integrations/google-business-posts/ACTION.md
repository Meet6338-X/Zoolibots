---
name: google-business-posts
tier: 2
credits: 3
requires: [llm, gbp-api]
status: spec
---

# Action: Google Business Profile Management

**Tier**: 2 — LLM + GBP API | **Credits**: 3 per action (post/update/review-response)

## Purpose
Automate GBP operations: posts, Q&A, review responses, info updates, photo uploads.

## Pipeline
1. **Connect**: OAuth to GBP account (user authorizes their business)
2. **Generate**: LLM writes post/reply per `google-business` + `review-management` skills
3. **Publish**: API call — post update, respond to review, update hours/attributes
4. **Track**: post views, review count/rating trends, search queries (GBP insights API)
5. **Alert**: new review → notify owner → draft response → approve → post

## Free APIs / self-hosted
- **Google Business Profile API**: free — accounts, locations, posts, reviews read/respond
- **Google My Business API** (legacy name, same thing)
- **Places API**: $200/mo free credit — nearby search, place details
- **Review monitoring**: GBP API reviews endpoint + webhook-free polling (15min cron via Inngest free tier)
- **OAuth**: Google OAuth2 free

## Key automations
- New review → draft response within 1hr (response rate affects ranking)
- Weekly GBP post auto-generated from latest content/product
- Hours/holiday updates
- Q&A seeding (common customer questions answered proactively)
- Photo uploads (new products, interior, team)

## Postgres tables
`gbp_locations` (business_id, location_id, tokens), `gbp_posts`, `gbp_reviews` (rating, text, response_status), `gbp_insights` (searches, calls, direction requests)
