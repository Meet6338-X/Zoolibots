# 07 · Roadmap: ITC Ledger

[← Brain map](README.md) · Product: [09 Lotus](09-lotus.md) · Build plan: [10 Phase 1 plan](10-phase1-plan.md) · Risks: [10 Regulation](10-regulation.md)

Revised 2026-12-17 after the owner approved a Phase 1 trial.

**Constraints for every phase:**

- No sales calls.
- No AI wrapper (works with the LLM off).
- Stub files and animal code stay untouched.
- New code goes in `src/itc/` and `web/itc/`.
- Never break the three regulatory red lines: no holding money, no GST API calls or filing, no pooled supplier scores.

Each phase has:

- a **done predicate**: a check that comes out true or false;
- a **money metric**;
- **PR-sized tasks**, one PR each.

Thresholds are estimates.

## Phase 1 · Weeks 1–2: ship the checker and take the first self-serve payment

Full spec (branches, files, formats, matching rules, tests) is in [10 Phase 1 plan](10-phase1-plan.md).

| PR | Branch | Delivers |
|---|---|---|
| 1 | `feat/itc-parsers` | GSTR-2B JSON/Excel and purchase-register parsers, plus anonymised fixtures |
| 2 | `feat/itc-matcher-ledger` | Deterministic 4-tier matcher, ledger statuses with carry-forward, ₹ stuck by supplier |
| 3 | `feat/itc-checker-pwa` | In-browser checker page with one-tap WhatsApp nudge links |
| 4 | `feat/itc-supplier-page` | Supplier page carried in the URL fragment (nothing stored on our server), and reminder sign-ups |
| 5 | `feat/itc-paid-ledger` | Razorpay Checkout, saved ledger, month-2 FIXED tracking, privacy and terms pages |

- **Done predicate:**
  - All 5 PRs merged and the page live at a public URL.
  - 100 or more free checks completed.
  - 1 or more live self-serve payments with no human contact.
  - No stub file in any diff.
- **Money metric:** first live payment, ₹1,499/yr per GSTIN (estimate).

## Phase 2 · Weeks 3–10: two 2B cycles, the kill test, and retention basics

| # | Task |
|---|---|
| 2.1 | Send the reminder on the 14th (when the 2B is out) to people who signed up, by email first. WhatsApp only after checking Meta's template rules |
| 2.2 | Email magic-link login, replacing the bookmark-key account link |
| 2.3 | Verified register imports for Busy and Zoho Books, built from real anonymised exports |
| 2.4 | Credit and debit notes (`cdnr`) and amended invoices (`b2ba`, `cdnra`) in the matcher |
| 2.5 | Funnel counters with no file data: check completed → nudge sent → supplier page opened → supplier ran a check → paid |
| 2.6 | Listings: Google Workspace Marketplace page, ICAI AI use-case submission, one post each in r/IndiaTax and r/CharteredAccountants |
| 2.7 | One-hour paid review by a CA or lawyer of [10 Regulation](10-regulation.md) and the Section 16(4) deadline rule |

- **Done predicate:** the kill-rule table in [04](04-bets.md) §5 has been measured over 2 full 2B cycles.
- **Thresholds:**
  - Pass: at least 500 checks, at least 30% of checks send a nudge, at least 25% of nudged invoices show up as fixed, at least 3% of supplier pages lead to a new check, and at least 3% of users pay.
  - Kill: fewer than 10% fixed, or fewer than 1% of users pay.
  - If only the user numbers fail, try one more cycle on a new channel.
- **Money metric:** paid GSTINs and ₹ credit recovered per paying GSTIN (the North Star).

## Phase 3 · Months 3–6: modules that plug into the ledger (only if Phase 2 passes)

| # | Module | Why it makes the core stickier |
|---|---|---|
| 3.1 | Payment hold list plus the Rule 37 180-day clock | The ledger shapes how the business pays its suppliers, so it gets used weekly |
| 3.2 | IMS accept/reject/pending suggestions from the ledger | Fits the portal's monthly process |
| 3.3 | CA plan: 25 GSTINs, multi-client view, ₹7,999/yr | One self-serve buyer brings many GSTINs |
| 3.4 | MCP tools `itc_stuck` and `supplier_status` on the existing MCP server | Lets users query the ledger from Claude or ChatGPT |
| 3.5 | Message templates in Hindi, Marathi and Gujarati, from the skills library | Raises the nudge fix rate |

- **Done predicate:**
  - Net revenue retention above 100%.
  - At least 20% of revenue from a Phase 3 module or the CA plan.
- **Money metric:** MRR and expansion revenue.

## Not on the roadmap

These cross the red lines in [10 Regulation](10-regulation.md):

- deleting the stub files (owner decision);
- calling GST APIs or filing returns;
- pooled supplier reliability scores;
- holding money;
- chasing other businesses for debts.
