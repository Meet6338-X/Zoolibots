---
name: cash-flow-forecast
tier: 3
credits: 8
requires: [postgres, llm]
status: spec
---

# Action: Cash Flow Forecast

**Tier**: 3 — Postgres + LLM | **Credits**: 8 per forecast

## Purpose
13-week rolling cash flow forecast — predict shortfalls before they happen, recommend actions.

## Data inputs
- **Inflows**: open invoices (expected payment dates), recurring revenue, seasonal patterns
- **Outflows**: recurring expenses (rent, payroll, subscriptions), upcoming bills, tax dates
- **Historical**: actual cash position, payment behavior patterns (avg days late)

## Forecast model
```
Week N cash = Week N-1 cash
  + expected inflows (invoices × probability of on-time payment)
  - scheduled outflows
  - buffer (5-10% safety margin)
```

Payment probability model: customer-specific historical on-time rate × invoice age factor.

## Output
- Week-by-week cash position chart (13 weeks)
- **Shortfall alerts**: weeks where cash < 0 or < 2-week runway
- **Action recommendations**: "Delay ₹X payment to vendor Y", "Chase invoice #123 from Client Z", "Move payroll to next cycle"
- Scenario analysis: best/expected/worst case

## Process
1. Pull invoices, expenses, recurring items from Postgres
2. Apply payment-probability model per customer
3. LLM generates narrative + recommendations (loads `skills/finance/cash-flow-forecast`)
4. Store forecast snapshot; weekly refresh via cron

## Free APIs / self-hosted
- **Invoice Ninja / Crater** (self-hosted): invoice + payment data source
- **Actual Budget** (self-hosted): expense tracking alternative
- **ERPNext** (self-hosted): full finance module if needed later
- **Postgres**: `invoices`, `expenses`, `recurring_items`, `cash_snapshots` tables
- **PDF/chart**: `pdfmake` or Recharts for dashboard

## Postgres tables
`invoices`, `expenses`, `recurring_items`, `cash_snapshots` (week, projected_in, projected_out, balance), `forecast_alerts`
