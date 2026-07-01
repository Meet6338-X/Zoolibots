---
name: call-notes-analysis
tier: 1
credits: 1
requires: [llm]
status: spec
---

# Action: Call/Meeting Notes Analysis

**Tier**: 1 — LLM only | **Credits**: 1 per transcript

## Purpose
Turn raw call notes/transcripts into structured CRM data: objections, next steps, deal signals, follow-up drafts.

## Inputs
- `transcript` — raw notes, recording transcript, or bullet points
- `context` — deal stage, prospect info (optional)

## Output
- Summary (3 bullets)
- Objections raised + suggested responses
- Commitments made (who promised what, by when)
- Buying signals / disqualifiers detected
- Next-step draft (follow-up email/message)
- CRM update payload: stage change suggestion, notes field

## Process
1. Load `skills/sales/negotiation-support` + `skills/leadership/elephant` (surface unspoken concerns)
2. LLM extracts structure from unstructured notes
3. Output maps to `crm-pipeline` fields for direct CRM update

## Free APIs / self-hosted
- **Transcription**: Whisper (local, free via `whisper.cpp`/`faster-whisper`) or Groq Whisper API (free tier, fast)
- **CRM write-back**: Dolibarr (self-hosted) REST API, or NocoDB table
- **Storage**: Postgres `call_notes` table linked to deal/contact

## Notes
High-frequency action — every sales call generates one. Cheap credits, high utility.
