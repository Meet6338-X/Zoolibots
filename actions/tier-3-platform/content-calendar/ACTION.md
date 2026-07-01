---
name: content-calendar
tier: 3
credits: 12
requires: [postgres, llm, tier-2-social]
status: spec
---

# Action: Content Calendar Generator

**Tier**: 3 — Postgres + LLM + Tier 2 publishing | **Credits**: 12 per monthly calendar

## Purpose
Generate a full month of cross-platform content — plan, create, schedule, publish.

## Inputs
- `business` — niche, audience, brand voice, goals
- `platforms` — which channels (instagram, linkedin, facebook, x, youtube, blog, whatsapp)
- `themes` — optional campaign themes/promos
- `cadence` — posts per week per platform

## Output
- Month-view calendar: date, platform, content type, topic, status
- Per-post: caption, hashtags, image concept, CTA, linked offer
- Content mix: 40% value/educational, 30% social proof/results, 20% promotional, 10% personal/behind-scenes
- Batch-approval workflow: review all → approve → schedule
- Feeds `social-publishing` (Tier 2) for execution

## Process
1. Load `skills/marketing/social-media` + `skills/marketing/brand-identity` + `copywriting`
2. LLM generates month plan: themes first, then per-post content
3. Store in Postgres `content_calendar` table
4. Approved items auto-schedule via `social-publishing` action
5. Weekly performance review adjusts next week's mix

## Free APIs / self-hosted
- **Postiz** (self-hosted): scheduling + publishing across all platforms
- **n8n** (self-hosted): workflow automation between generation and posting
- **Canva API** (free tier): auto-generate image templates with text overlay
- **Postgres**: `content_calendar`, `content_posts`, `content_templates` tables
- **Google Sheets sync**: export calendar for client review (Sheets API free)

## Postgres tables
`content_calendar` (date, platform, theme, status), `content_posts` (platform, caption, hashtags, media_url, scheduled_at, published_at, metrics)
