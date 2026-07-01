---
name: draft-proposal
tier: 1
credits: 5
requires: [llm]
status: spec
---

# Action: Draft Proposal

**Tier**: 1 — LLM only | **Credits**: 5 per proposal

## Purpose
Generate a client-ready proposal/quote document from a deal brief.

## Inputs
- `client` — name, industry, known pain points
- `scope` — deliverables, timeline, team
- `pricing` — packages/options, payment terms
- `proof` — relevant case studies, testimonials

## Output
- Structured proposal: executive summary → problem → solution → scope → timeline → investment → terms → CTA
- Optional: PDF-ready markdown, covering letter, follow-up sequence

## Process
1. Load `skills/sales/proposals-quoting` + `skills/marketing/copywriting`
2. LLM drafts proposal; anchor pricing with good/better/best options
3. Human review gate before send (proposals are high-stakes)

## Free APIs / self-hosted
- **Documenso** (self-hosted, open-source DocuSign) for e-signatures
- **PDF generation**: `@react-pdf/renderer` or `pdfmake` (free, local)
- **Storage**: local `proposals/` dir or Cloudflare R2 free tier (10GB)
- **Template**: store approved proposal templates in Postgres `templates` table

## Notes
Output feeds `negotiation-support` skill when client pushes back.
