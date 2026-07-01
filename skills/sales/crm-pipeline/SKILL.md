---
name: crm-pipeline
description: CRM hygiene and pipeline management — deal stages, forecasting, pipeline reviews, CRM data quality, sales process discipline. Use when managing deals, forecasting revenue, cleaning CRM data, or building sales process.
---

# CRM Hygiene & Pipeline Management

## Pipeline Stages (define YOUR stages)
Example B2B SaaS pipeline:
1. **Prospecting**: identified, not yet contacted
2. **Qualified**: need confirmed, budget/timeline discussed
3. **Discovery**: deep-dive call scheduled/completed
4. **Proposal**: sent pricing/proposal
5. **Negotiation**: terms being discussed
6. **Closed Won** / **Closed Lost** (with reason codes)

**Rules**: every deal has ONE stage, a next step with date, and an owner. No "maybe" stages.

## Deal Hygiene (daily/weekly)
- **Every deal has a next step**: if no next step scheduled, the deal is dead or neglected.
- **Update same day**: notes, stage changes, stakeholder changes logged immediately.
- **Champion identified**: who inside the account is fighting for you? If you can't name them, you don't have a deal.
- **Economic buyer access**: have you spoken to the person who signs? If not, you're selling to a gatekeeper.
- **Close date realism**: push dates that slip. A deal that keeps slipping is a deal that's dying.

## Forecasting
- **Weighted pipeline**: deal value × probability by stage (Prospecting 10%, Qualified 25%, Discovery 50%, Proposal 75%, Negotiation 90%).
- **Commit vs. best case vs. pipeline**: commit = deals you're confident close this period; best case = likely; pipeline = everything.
- **Slippage tracking**: deals that moved out of quarter — measure slippage rate, not just close rate.
- **Forecast accuracy**: track predicted vs. actual monthly. Improve by tightening qualification, not by sandbagging.

## Pipeline Review (weekly, 30 min)
For each deal:
1. What's the stage and why?
2. What's the next step and when?
3. Who's the champion? Economic buyer?
4. What's the biggest risk?
5. What would make this deal slip?

**Red flags**: no next step, single-threaded (only one contact), no economic buyer access, close date >90 days without milestone, "verbal yes" with no paper process.

## CRM Data Quality
- **Required fields**: company, contact, deal value, stage, close date, next step — enforced at entry.
- **Deduplication**: merge duplicates monthly. Clean data = clean forecast.
- **Activity logging**: every call/email/meeting logged. If it's not in CRM, it didn't happen.
- **Contact roles**: tag decision maker, champion, influencer, blocker, end user.
- **Lost reason codes**: price, competitor, timing, no decision, poor fit — analyze quarterly.

## Sales Process Documentation
- **Stage exit criteria**: what must be true to move from Discovery → Proposal? Write it down.
- **Sales playbook**: messaging by persona, objection handling, competitive positioning, email templates.
- **Rituals**: daily standup (pipeline blockers), weekly pipeline review, monthly forecast call, quarterly retro.

## Tools
- **Free/cheap**: HubSpot CRM (free tier), Pipedrive, Zoho CRM, Notion + Airtable
- **Growing**: Salesforce, HubSpot paid, Close, Copper
- **Enterprise**: Salesforce, Microsoft Dynamics, SAP

## Metrics
- Pipeline coverage ratio (pipeline $ / quota $)
- Average deal size
- Sales cycle length
- Win rate by stage and by rep
- Forecast accuracy (% predicted that closed)
- CRM adoption rate (% deals with complete data)
