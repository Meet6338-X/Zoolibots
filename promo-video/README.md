# Zoolibots — Promo Video

Marketing video project for Zoolibots: the business-operations AI platform
(66 skills + 22 actions + MCP server with credit system).

## Structure

- `script/` — video scripts, storyboards, shot lists
- `assets/` — logos, brand kit, fonts, color palette, screen recordings, b-roll
- `voiceover/` — voiceover scripts, audio takes, TTS drafts
- `renders/` — final video exports (mp4, vertical + horizontal cuts)
- `thumbnails/` — video thumbnails for YouTube/LinkedIn/Instagram

## Video variants to produce

- [x] **Full project film** (2:45) — `renders/zoolibots-full.mp4` — Zelios style, AI voiceover + Kevin MacLeod music
- [ ] **Launch teaser** (30s) — cut down from the full film
- [ ] **Vertical cut** (30–60s, 9:16) — Reels/Shorts/TikTok (re-compose at 1080×1920)
- [ ] **Feature deep-dives** (45s each) — skills, actions, credits/MCP

## Remotion project (`remotion/`)

- Composition: `ZoolibotsFull` — 1920×1080, 60fps, 9900 frames (165s)
- `npm run studio` — preview in Remotion Studio
- `npm run render` — render final mp4 to `../renders/`
- Scenes: `src/scenes.tsx` (7 scenes), primitives: `src/components/ui.tsx`
- Audio: VO in `public/voice/`, music in `public/music/` (see ASSETS.md for licenses)

## Production skill

`skills/zelios-promo/SKILL.md` — the full Zelios animation spec: 3 reference styles
(NeuraFlow dark glass / Supahub polarity-flip / LangEase light ramp), motion physics,
7 Remotion primitives, beat-synced pacing structure, and Zoolibots-specific mapping.

## Brand notes

- CLI aesthetic: dark terminal + gradient ZOOLIBOTS banner (cyan→blue→magenta)
- Tagline candidates: "Your business ops team in one command" / "Every skill a business needs"
- Key proof points: 66 skills, 22 actions, 3 tiers, MCP-ready, India-focused (WhatsApp, GST, tenders, schemes)
