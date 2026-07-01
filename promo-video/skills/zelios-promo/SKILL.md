---
name: zelios-promo
description: Zelios-style SaaS promo video production — beat-locked kinetic typography, 3D-tilted UI match-cuts, dual-polarity scenes (dark glass / light speed-ramp), Remotion implementation spec. Use when scripting, storyboarding, or building promo/demo videos for Zoolibots or similar SaaS products.
---

# Zelios-Style Promo Video Production

All promo videos come from one animation studio (**Zelios**) and share one core formula:
**beat-locked kinetic typography paired with 3D-tilted UI match-cuts.** Text, icons, and
software interfaces are treated as physical objects moving through a single continuous
3D camera space — never static screen recordings.

## 1. The Three Reference Styles

| Element | **NeuraFlow** (Dark 3D Glass) | **Supahub** (Typo-Crazy Polarity Flip) | **LangEase** (Light Speed-Ramp) |
|---|---|---|---|
| Visual vibe | Futuristic dark-mode AI showcase | High-energy funk/pop kinetic promo | Ultra-clean Apple-style launch ad |
| Background | Obsidian `#03050C`, top-down blue volumetric beams + horizon glow | Rapid flips: deep plum-black `#0E0D1B` ↔ crisp white `#FAFAFD`, corner mesh glows | Pure alabaster `#F8FAFC`, soft blue ambient drop-shadows |
| Accent palette | Cobalt `#1D63FF`, icy cyan `#93C5FD`, silver-white gradients | Violet `#7C3AED` → neon magenta `#EC4899`, text bloom | Electric royal `#2563EB` → sky cyan `#38BDF8` |
| Signature typography | Metallic vertical-gradient headers, giant ghost watermark behind UI, AI typewriter chat | Word-by-word beat cuts, inline `✦` star pushing words apart, blurred 3D word clouds, massive zoom-through words | Rapid-fire 1-word flashes, directional blur, color-shifting active words, star-trail reveal |
| Signature motion edits | Detached floating dashboard widgets, orbiting glass ring nodes, 3D curved-card carousel | Star & neon-ring shape wipes, orbiting Slack/Discord/Gmail pills, springy 3D Memojis on Kanban | Tactile cursor click-to-zoom, 4 converging phones, ribbon→progress-bar match-cut (`81→99→100` + confetti), 4-corner card clone burst |

Reference videos: NeuraFlow `youtube.com/watch?v=aSte18D2_YE`, Supahub `aAvDI1qae-U`, LangEase `SgmuplXU2iY`.

## 2. Core Motion & Pacing Rules (Remotion)

Energy comes from **timing curves and frame rate**, not artwork complexity.

- **60 FPS, 1920×1080** — kinetic cuts look stuttery at 30fps.
- **Zero linear movement.** Everything uses aggressive ease-out or whip speed-ramps:
  - Snappy UI/text entry: `Easing.bezier(0.16, 1, 0.3, 1)` — fast burst, silky settle
  - Match-cut/whip-pan: `Easing.bezier(0.85, 0, 0.15, 1)` — speed peaks AT the cut frame
  - Pop-ins: `spring({ fps: 60, config: { mass: 0.7, stiffness: 220, damping: 14 } })`
- **No dead frames** — even settled elements keep subtle drift (`scale 1.0→1.04` or `translateY 0→-8px`) until the next cut.
- **Beat-grid editing** — 120–128 BPM track; at 120 BPM/60fps, 1 beat = **30 frames**, half-beat word cuts = **12–15 frames**.
- **Fake motion blur** — animate CSS `filter: blur()` over the first 6–8 frames of fast slides (`interpolate(progress, [0, 0.35, 1], [12, 2, 0])`).

## 3. The 7 Reusable Primitives

### A. Kinetic Typography Engine
- Font: geometric neo-grotesk (Inter / Plus Jakarta Sans / SF Pro), SemiBold–Bold, `letterSpacing: -0.035em`
- **Masked rise**: each word in `overflow:hidden`, `translateY(110%→0%)`, 3–4 frame stagger
- **Inline icon push**: 4-point star `✦` in flex row; animate width `0→64px` + scale `0→1` with spring so words physically slide apart
- **Selective gradient + bloom**: 1–2 power words get `linear-gradient(90deg,#8B5CF6,#EC4899)` + `background-clip:text` + blurred duplicate behind (`blur(18px)`, opacity .65)
- **Depth-of-field word cloud**: hero word sharp at zIndex 10; 5–7 secondary keywords blurred `4–10px`, opacity `.35–.7`, opposing parallax
- **Sparkle-led trigger**: star travels an arc; words highlight the exact frame it passes

### B. Seamless Transitions (never crossfades)
- **Shape-mask expansion**: star scales `1→55` over 14 frames + 90° rotation; swap scene polarity at full cover
- **Zoom-through type**: huge word `scale(1→40)` into a letter stem → cut to next scene's bg color
- **Concentric neon rings**: expanding `2px` stroked circles with `box-shadow` glow sweep scenes
- **Match-cut morph**: whip-pan off UI accent → full-bleed streak → shrink height into progress bar (`81→99→100`) → collapse to checkmark + confetti

### C. 3D Camera & Floating UI Stage
- Global rig: `perspective: 1200px`, `transformStyle: preserve-3d` — never flat screenshots
- **Angled slab entry**: `rotateX(22deg) rotateY(-8deg)` rising from bottom, easing flatter on zoom
- **Detached widgets**: key UI elements on `translateZ(60px)` layers with colored shadows
- **4-corner convergence**: device frames fly in from all corners framing centered copy
- **3D curved carousel**: 4 glass cards on Y-axis ring (`rotateY(i*90deg) translateZ(340px)`), pitched `rotateX(35deg)`
- **Tactile cursor**: pointer on bezier path, `scale(0.82)` for 4 frames on click + ripple

### D. Atmospheric Lighting
- Light mode: huge soft radial blobs (`rgba(168,85,247,.22)` / `rgba(59,130,246,.16)`, `blur(120px)`) orbiting opposite corners
- Dark mode: top-down angled gradient cones (`mix-blend-mode: screen`), glassmorphic borders (`1px solid rgba(255,255,255,.16)` + top-edge highlight), faint rising particles

## 4. Master Spec (Remotion)

```markdown
# Remotion Kinetic SaaS Promo Video Specification

## Composition
- 1920x1080 (16:9), 60 FPS, 30–45s (1800–2700 frames)
- Libs: remotion, @remotion/transitions, @remotion/google-fonts, lucide-react

## Visual system (dual polarity + glow)
- Dark BG: #0B0A16 + radial glow orbs (#7C3AED@25%, #2563EB@20%)
- Light BG: #F8FAFC + corner mesh (#E9D5FF & #DBEAFE, blur 120px)
- Accent gradient: linear-gradient(90deg, #6366F1, #A855F7, #EC4899) [or #2563EB→#38BDF8 clean tech]
- Glass cards (dark): rgba(15,23,42,.55), backdrop-blur(20px), border rgba(255,255,255,.15)
- Glass cards (light): #FFF, border rgba(15,23,42,.08), shadow 0 25px 60px rgba(37,99,235,.14)

## Motion physics (strict)
- NEVER linear easing
- Snap-in: bezier(0.16,1,0.3,1), 14–22 frames
- Whip/match-cut: bezier(0.85,0,0.15,1), 12–16 frames
- Pop: spring mass .7 / stiffness 220 / damping 14
- Motion blur: blur(12→0px) over first 6 frames of fast slides
- Continuous drift on every scene (scale 1.0→1.04) — no static frames

## Required components
1. <KineticPhrase> — word-split masked rise, inline ✦ push-apart, gradient+bloom highlights
2. <StarMaskTransition> — star 0→55x + 90° rotation hard-cuts dark↔light scenes
3. <WordCloudDepth> — sharp hero + 6 drifting blurred keywords
4. <Camera3DStage> — perspective(1200px) tilted UI, detached widgets, 4-corner frames
5. <MorphProgressBar> — gradient bar + counter 0→100 → glass checkmark + confetti
6. <TactileCursor> — bezier pointer, scale .82 on click frames

## Pacing (120–128 BPM)
- Beat 1 Hook (0–3s): dark BG, 1–2 word flashes on beats → star fills screen → flip to light
- Beat 2 Brand (3–6s): logo lockup → blurs into 3D keyword cloud
- Beat 3 Inputs (6–12s): source pills orbit → converge into tilted dashboard rising
- Beat 4 Action+Match-cut (12–20s): cursor click → 4-corner burst OR MorphProgressBar → checkmark+confetti
- Beat 5 Features (20–28s): polarity flip → tilted UI cards / curved carousel → micro-UI zoom
- Beat 6 Outro (28–32s): sparkle-led 3-word tagline → logo + URL over light beams
```

## 5. Zoolibots-Specific Application

When producing Zoolibots promos, map product truth into this grammar:

- **Hero visuals**: CLI terminal + gradient ZOOLIBOTS banner, skill/action cards as glass UI, credit-counter morphs (`1500 → 1498cr` as "usage" proof)
- **Beat 3 inputs**: WhatsApp/GST/tender/e-commerce icons as orbiting pills → converge into dashboard
- **Beat 4 match-cut**: cursor clicks `zk_run_action` → progress bar morph → checkmark = "action executed, credits deducted"
- **Beat 5 features**: 66 skills carousel (curved ring), 22 actions grid, MCP server card
- **Beat 6 tagline**: e.g. "Skills. Actions. Credits." or "Every skill a business needs."
- **Polarity**: dark mode for CLI/terminal scenes, light mode for dashboard/business scenes
- **Palette**: lean `#2563EB→#38BDF8` clean-tech gradient for trust; violet/magenta reserved for accent words
