---
name: draft-invoice
tier: 1
credits: 1
requires: [llm]
status: spec
---

# Action: Draft Invoice

**Tier**: 1 — LLM only | **Credits**: 1 per invoice

## Purpose
Generate a compliant invoice (GST-ready for India) with line items, taxes, payment terms.

## Inputs
- `seller` — business name, GSTIN, address, bank details
- `client` — name, GSTIN (if registered), address
- `line_items` — description, qty, rate, HSN/SAC code
- `terms` — payment terms, due date, place of supply

## Output
- Invoice number (sequential, gapless — legal requirement)
- Tax computation: CGST/SGST or IGST based on place of supply
- PDF-ready invoice + payment reminder copy
- Ledger entry draft for bookkeeping sync

## Process
1. Load `skills/finance/invoicing` + `skills/finance/bookkeeping`
2. LLM computes taxes (CGST+SGST intra-state, IGST inter-state) — verify with `gst` logic
3. Render PDF, store metadata in Postgres `invoices` table

## Free APIs / self-hosted
- **Invoice Ninja** (self-hosted, free community edition) — full invoicing + payments + client portal
- **Crater** (self-hosted, simpler) — clean invoice generator
- **PDF**: `pdfmake` / Puppeteer print-to-PDF
- **Payment links**: Razorpay payment links (free to create, fee on transaction only)
- **Ledger**: write to `credit_ledger`-style `transactions` table

## Notes
Sequence: invoice → send (email/WhatsApp) → reminder schedule → mark paid → ledger entry.
