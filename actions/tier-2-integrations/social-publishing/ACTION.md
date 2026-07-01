---
name: social-publishing
tier: 2
credits: 5
requires: [llm, social-apis]
status: spec
---

# Action: Social Media Publishing

**Tier**: 2 — LLM + social APIs | **Credits**: 5 per post (generated + published)

## Pipeline
1. **Generate**: LLM creates platform-native content (caption, hashtags, image concept) per `social-media` skill
2. **Review**: optional approval queue in dashboard
3. **Schedule/publish**: post to connected accounts via API/scheduler
4. **Track**: engagement metrics pulled back via APIs/analytics
5. **Report**: per-platform performance to Postgres `social_posts`

## Free APIs / self-hosted (pick one)
- **Postiz** (self-hosted, open-source): unified social scheduler — Instagram, LinkedIn, X, Facebook, YouTube, TikTok, Threads, Pinterest, Reddit, Bluesky, Mastodon — best free option
- **Buffer**: free tier 3 channels, 10 scheduled posts each
- **Meta Graph API**: free — Instagram/Facebook/WhatsApp direct posting (needs Business accounts)
- **LinkedIn API**: free — org page + personal posting (limited)
- **X API**: free tier = write-only, 500 posts/mo, 17 req/24h — limited
- **YouTube Data API**: free — upload + analytics
- **Telegram Bot API**: free — channel posting
- **n8n** (self-hosted): workflow glue between content gen and posting

## Content flow
`content-calendar` (Tier 3) generates month plan → `social-publishing` executes → analytics feed back.

## Postgres tables
`social_accounts` (platform, tokens), `social_posts` (content, scheduled_at, status, metrics JSONB)
