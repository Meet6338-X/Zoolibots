---
name: product-listing
tier: 1
credits: 2
requires: [llm]
status: spec
---

# Action: Product Listing Generation

**Tier**: 1 — LLM only | **Credits**: 2 per listing

## Purpose
Generate marketplace-ready product listings (title, description, bullets, tags) from product info/photos.

## Inputs
- `product` — name, category, specs, price, photos (optional image URLs)
- `marketplace` — amazon | flipkart | meesho | shopify | instagram
- `keywords` — target search terms (optional; derived if absent)

## Output
- Optimized title (keyword-front-loaded, within char limits)
- Bulleted features + benefit-led description
- Backend keywords/search terms
- FAQ block (marketplace-required questions)
- Category mapping suggestion

## Process
1. Load `skills/ecommerce/marketplace-listings` + `skills/ecommerce/product-content` + `skills/marketing/copywriting`
2. LLM generates per-marketplace variant (char limits differ)
3. Compliance scan: no banned claims per marketplace policy

## Free APIs / self-hosted
- **Image hosting**: Cloudflare R2 free tier or local `/uploads` dir
- **Image optimization**: `sharp` (free, local) — resize/convert for marketplace specs
- **Publishing**: manual copy-paste initially; later Shopify API (free) / marketplace seller APIs

## Notes
Pairs with `whatsapp-commerce` for catalog sync and `product-content` skill.
