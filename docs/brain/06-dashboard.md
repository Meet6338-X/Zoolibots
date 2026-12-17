# 06 · Operator dashboard: the ITC War Room

> **Out of date (2026-12-17 evening):** this doc assumes the CA-firm, sales-led plan. Use [09 Lotus](09-lotus.md) for the current product and Phase 1. This doc gets revised after the owner approves 09.

[← Brain map](README.md) · Prev: [05 Decision](05-decision.md) · Next: [07 Roadmap](07-roadmap.md)

The buyer is a CA firm partner, and their articles or staff do the daily work. The board uses a **hospital triage** metaphor ([designer crossover 3](../../.team/results/designer-1.md)) and borrows proven patterns from the best operator dashboards (sources in [03](03-competitors.md) and `filling.md` §D(a)).

## Jobs to be done

1. "Which clients have an open ITC gap, and how much money is involved?"
2. "What do I need to approve before anything goes out?"
3. "Is this worth what I pay?" (₹ recovered vs ₹ spent)
4. "Did anything fail, and can I re-run it?"
5. "What do I send the client this month?"

## Screens

| Screen | What it shows | Pattern borrowed from |
|---|---|---|
| **Ward board** (home) | One bed per client GSTIN. Red = ₹ ITC at risk above the firm's threshold. Amber = supplier hasn't filed. Green = reconciled. A deadline banner counts down to the 3B due date. An action strip at the top lists approvals waiting, failed runs and low credits | Stripe Home: notifications and widgets ([docs](https://docs.stripe.com/dashboard/basics)) |
| **Patient chart** (client detail) | Matched, mismatched and missing lines, each with a **match reason** ("normalised 25-26/xyz → 2526/xyz", "amount within ₹1, date +3 days"). Each line shows the treatment so far: "nudge sent 2h ago, read". Export to Excel | Stripe Workbench: request → response → linked objects ([docs](https://docs.stripe.com/workbench)) |
| **Approvals rack** | Drafted supplier messages and client reports, shown as **flight strips** that move DRAFTED → APPROVED → SENT → READ → FIXED. Approve one, edit, or approve all for a client. Nothing sends without approval | Fin outcome funnel with "view conversations" ([help](https://www.intercom.com/help/en/articles/11390083-monitor-fin-s-performance-with-clarity-and-confidence)) + designer's ATC strips |
| **Discharge summary** | Mismatches closed this cycle, by client. One click produces the client PDF | n/a (our own) |
| **Run history** | Every run with status, credits, inputs and duration. Filter by client or status. Replay failed runs | Zapier Zap history with replay ([help](https://help.zapier.com/hc/en-us/articles/8496291148685-View-and-manage-your-Zap-history)) |
| **Credits & ROI** | Balance, usage by client, cost per run, **₹ recovered ÷ ₹ spent**, estimated hours saved (labelled as an estimate), and a "refund unused credits" button | PostHog cost-by-customer ([docs](https://posthog.com/docs/llm-analytics/dashboard)), Anthropic usage-by-key ([docs](https://platform.claude.com/docs/en/build-with-claude/usage-cost-api)) |
| **Crew panel** (optional skin) | The animal personas as named agents on each bed: Owl reconciles, Bee chases suppliers, Black Swan flags risk | Designer crossover 5, harvested |

## Metrics

- **North Star:** ₹ ITC recovered per firm per month. Per `the-unicorn` skill, use one clarity metric and avoid vanity metrics.
- **Activation:** the firm's first client is reconciled on its own files within 24 hours of signup.
- **Retention:** the firm reconciles again in the next 2B cycle.
- **Quality:** the share of matches the CA overrides. Target trends down. This is the trust metric.
- **Off the home screen:** skills count, messages sent, signups.

## Alerts

- 2B is available but a client is not reconciled by the 16th. The threshold is an estimate and the firm can change it.
- A supplier owes more than the firm's ₹ threshold and hasn't replied in 7 days.
- The credit balance is below one cycle's expected use.
- A run failed. The ledger already refunds automatically ([01 Truth](01-truth.md)), so the alert tells the CA the refund happened.

## Why it beats the benchmarks for this buyer

- **Zapier, Make, Lindy:** they report runs and credits. We report **rupees recovered** against credits spent. Reviewers say their credits are a "black box" ([Lindy, Trustpilot](https://www.trustpilot.com/review/lindy.ai?page=1)). Ours show cost per run and a refund button.
- **Clear and TaxOne:** they report matches. We show **why** each line matched and what has been done about each mismatch.
- **Fin:** it reports resolutions it assumes happened ([community complaint](https://community.intercom.com/ask-the-intercom-team-about-fin-54/fin-s-flawed-assumed-resolved-pricing-design-8929)). We count a line FIXED only when the next 2B shows it, so every claim is verified against government data.
- **Every one of the above:** none has a multi-client ward view built for a firm that serves many GSTINs.
