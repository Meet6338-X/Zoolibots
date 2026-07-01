---
name: swot-analysis
tier: 1
credits: 3
requires: [llm]
status: spec
---

# Action: SWOT + Positioning Analysis

**Tier**: 1 — LLM only | **Credits**: 3 per analysis

## Purpose
Generate a structured SWOT with actionable strategy — not just a 4-quadrant list.

## Inputs
- `business` — description, industry, size, location, stage
- `context` — competitors, market notes, internal constraints (optional)
- `depth` — quick | standard | deep

## Output
- SWOT matrix: strengths, weaknesses, opportunities, threats — each item evidence-based, not generic
- Cross-analysis: SO strategies (use strengths to seize opportunities), WT defenses, etc.
- Priority actions: top 3 plays ranked by impact/effort
- Positioning statement draft

## Process
1. Load `skills/strategy/swot-positioning` + `skills/strategy/owl`
2. LLM generates; flagged generic items rejected ("good team" without evidence = reject)
3. Optional: enrich with `competitor-brief` output if available

## Free APIs / self-hosted
- **Market data**: none free at quality — rely on user-provided context + LLM knowledge
- **Storage**: Postgres `analyses` table (business_id, type, result JSONB, created_at)
- **Refresh**: scheduled re-run quarterly via Inngest cron (free tier)

## Notes
Feeds `business-plan-draft` and `growth-audit` (Tier 3).
