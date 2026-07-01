---
name: local-seo
description: Local SEO — local keyword research, citations, local link building, location pages, local content, map pack optimization, multi-location strategy. Use when optimizing for local search, building citations, or improving local organic rankings.
---

# Local SEO

## Local Keyword Research
- **Modifiers**: "near me," city name, neighborhood, "best [service] in [city]"
- **Tools**: Google Keyword Planner (location targeting), Google Trends (geo comparison), local rank trackers.
- **Search intent**: local searches have high purchase intent — "plumber near me" > "plumbing tips."
- **Long-tail**: "emergency plumber in Koramangala" beats "plumber."

## Citations (NAP Consistency)
**NAP = Name, Address, Phone** — must be identical everywhere:
- Your website
- Google Business Profile
- Facebook, Instagram, LinkedIn
- Yelp, Bing Places, Apple Maps
- Industry directories (Sulekha, Justdial, IndiaMART for India)
- Chamber of Commerce, local business associations

**Rules**:
- Exact same format everywhere (don't write "St." on one site, "Street" on another)
- Consistent phone number (local preferred over toll-free)
- No duplicates — one listing per location per platform

## Citation Building
- **Tier 1**: Google, Bing, Apple Maps, Facebook, Yelp
- **Tier 2**: industry-specific directories (healthcare: Healthgrades; legal: Avvo; home services: HomeAdvisor/Angi)
- **Tier 3**: local directories, chamber of commerce, data aggregators (Infogroup, Neustar)
- **India-specific**: Justdial, Sulekha, IndiaMART, AskLaila, Zaubacorp
- **Data aggregators**: submit once, syndicate to many — Yext, BrightLocal, Moz Local.

## Local Link Building
- **Local sponsorships**: sponsor youth sports, school events, charity runs — get listed on their sites.
- **Local news**: pitch stories to community newspapers, local TV/radio.
- **Chamber of commerce**: join, get listed, attend events.
- **Local partnerships**: cross-promote with complementary businesses.
- **Community involvement**: host events, workshops, classes — get coverage.
- **Testimonials**: partner businesses linking to you with endorsement.

## Location Pages (for multi-location)
- **Unique content per location**: don't duplicate pages with city name swapped.
- **Include**: local team, local testimonials, local photos, area-specific services, local schema markup.
- **Service + location pages**: "Plumbing Services in Koramangala" > generic "Plumbing Services."
- **Avoid doorway pages**: thin pages with just city name = penalty. Add genuine local value.

## Local Content Strategy
- **Local news/events**: cover what's happening in your area.
- **Local guides**: "Best coffee shops in [neighborhood]," "Moving to [city] guide."
- **Case studies**: local customer success stories.
- **Hyperlocal targeting**: neighborhood-level content for service areas.

## Map Pack Optimization (the 3-pack)
The map pack (top 3 local results) gets ~44% of clicks. To rank:
- Complete Google Business Profile (see google-business skill)
- Reviews: volume + recency + rating
- Citations: consistent NAP across web
- Local links: from local sites, directories, news
- Engagement: posts, photos, Q&A, messaging
- Keywords: city + service in title, description, content

## Schema Markup (LocalBusiness)
```json
{
  "@type": "LocalBusiness",
  "name": "Business Name",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "123 Main St",
    "addressLocality": "City",
    "addressRegion": "State",
    "postalCode": "12345",
    "addressCountry": "IN"
  },
  "telephone": "+91-...",
  "openingHours": "Mo-Fr 09:00-18:00",
  "geo": { "@type": "GeoCoordinates", "latitude": ..., "longitude": ... }
}
```

## Metrics
- Map pack rankings (track target keywords + locations)
- Organic local traffic (Google Analytics, geo-filtered)
- Citation accuracy (% listings with correct NAP)
- Review velocity (reviews/month)
- Local link growth
- Call/direction clicks from GBP

## Tools
- **Rank tracking**: BrightLocal, Local Falcon, Whitespark, Grid My Business
- **Citation management**: Yext, BrightLocal, Moz Local, Synup
- **Review monitoring**: Birdeye, Podium, Grade.us
- **Schema**: Google Structured Data Testing Tool, Schema.org
- **India**: Justdial, Sulekha, IndiaMART dashboards
