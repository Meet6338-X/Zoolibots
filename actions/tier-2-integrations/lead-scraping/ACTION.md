---
name: lead-scraping
tier: 2
credits: 8
requires: [scraper]
status: spec
---

# Action: Lead Scraping & Enrichment

**Tier**: 2 — scraping APIs | **Credits**: 8 per 100 leads

## Purpose
Find businesses/prospects matching criteria: niche + city → names, phones, emails, ratings, websites.

## Pipeline
1. **Query spec**: niche ("dentists"), location ("Indore"), filters (rating>4, has_website)
2. **Scrape**: Google Maps / JustDial / IndiaMART / social platforms via scraper
3. **Normalize**: dedupe on phone/name+city hash, validate emails/phones
4. **Enrich** (optional): website scrape → email finder → social profiles
5. **Store**: Postgres `leads` table with source + confidence score
6. **Export**: CSV or feed directly into `cold-email-campaign` / `whatsapp-broadcast`

## Free APIs / self-hosted (pick one)
- **Apify**: free $5/mo credit — Google Maps Scraper, Instagram, Facebook, JustDial actors; best free option
- **SerpAPI**: 100 searches/mo free — Google Maps/local results
- **Crawl4AI / ScrapeGraphAI** (self-hosted, free): LLM-friendly web scraping, open source
- **Playwright** (already have MCP): self-hosted browser automation — free, full control, slower
- **changedetection.io** (self-hosted): monitor competitor/listing pages for changes
- **Hunter.io**: 25 free searches/mo for email finding
- **Hunter alternatives**: Snov.io free 50 credits/mo, Skrapp free 100/mo

## Ethics & legal
- Respect robots.txt + ToS — Google Maps scraping violates Google ToS (use Apify's compliant actors or manual export)
- India DPDP: scraped business data (public listings) is generally OK for B2B outreach; personal data needs care
- Dedupe + suppress list prevents spam complaints

## Postgres tables
`leads` (source, niche, city, phone, email, website, rating, raw JSONB), `scrape_jobs`, `lead_suppressions`
