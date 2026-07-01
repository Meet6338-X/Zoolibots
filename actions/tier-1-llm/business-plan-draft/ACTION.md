---
name: business-plan-draft
tier: 1
credits: 8
requires: [llm]
status: spec
---

# Action: Business Plan Draft

**Tier**: 1 — LLM only | **Credits**: 8 per plan (heaviest generation)

## Purpose
Generate a complete business plan document — for loans, investors, partners, or internal clarity.

## Inputs
- `business` — idea/description, industry, location, stage
- `financials` — revenue, costs, funding needed, projections (optional; estimated if absent)
- `audience` — bank-loan | investor | partner | internal
- `depth` — lean-canvas | standard | full

## Output
- Audience-appropriate plan:
  - **Bank/loan**: emphasis on repayment ability, collateral, cash flow
  - **Investor**: market size, traction, moat, team, financials
  - **Partner**: mutual benefit, operational fit, governance
- Sections: executive summary, problem, solution, market, model, marketing, ops, financials, risks, ask

## Process
1. Load `skills/strategy/business-plan` + `skills/startups/the-unicorn` + relevant domain skills
2. LLM drafts; every number flagged as assumption vs. actual
3. Review gate mandatory — financial projections need human validation

## Free APIs / self-hosted
- **Templates**: store approved plan templates in Postgres `templates`
- **Financial modeling**: sheet templates (Google Sheets API free tier) for projections
- **Export**: PDF via `pdfmake`/Puppeteer; DOCX via `docx` npm package
- **Storage**: local or R2 free tier

## Notes
India-specific variant should pull from `government-schemes` + `tender-bidding` skills for govt funding angles.
