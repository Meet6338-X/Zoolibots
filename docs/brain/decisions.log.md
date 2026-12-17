# Decisions log (append-only)

[← Brain map](README.md)

Format: date · decision · alternatives considered · reason · status. Add new entries at the bottom and never edit old ones. To reverse a decision, append a new entry that supersedes it.

---

**2026-12-17 · Stop evidence collection; plan from the evidence we have.**
- Alternatives: keep researching competitors and pains.
- Reason: owner instruction. 30 problems and about 40 competitors are already in [`filling.md`](../../.team/results/filling.md).
- Status: ACCEPTED (owner).

**2026-12-17 · Lead with one money outcome rather than the 66-skill catalog.**
- Alternatives: keep the "company in a box" breadth; add more skills.
- Reason: 5 Whys and inversion in [01](01-truth.md). Advice-only output competes with free chatbots.
- Status: PROPOSED.

**2026-12-17 · Recommend Bet 1, ITC War Room for CA firms.**
- Alternatives: Bet 2 Courier Court (score 18/25); Bet 3 Receivables Exchange (19/25).
- Reason: Bet 1 scored 21/25. It needs file inputs only and gives one-to-many distribution ([04](04-bets.md), [05](05-decision.md)).
- Status: PROPOSED.

**2026-12-17 · Kill rule: if fewer than 5 of 20 CA firms prepay in Phase 0, switch to Bet 2.**
- Alternatives: no kill rule; a looser 3-of-20 threshold.
- Reason: `the-unicorn` says to set kill criteria in advance. 25% conversion from warm demos is the bar (judgment).
- Status: PROPOSED.

**2026-12-17 · Day-one billing: Razorpay payment link + existing credit ledger.**
- Alternatives: build a full subscription billing integration; use Stripe.
- Reason: zero build time. The ledger already handles idempotent debits and refunds ([01](01-truth.md)).
- Status: PROPOSED.

**2026-12-17 · Do not build a WhatsApp FAQ or support bot.**
- Alternatives: a WATI/Interakt-style inbox bot.
- Reason: Meta offers Business AI free to Indian SMBs ([Meta](https://about.fb.com/news/2026/05/introducing-business-ai-on-whatsapp-for-small-businesses-in-india/)).
- Status: PROPOSED.

**2026-12-17 · Designer crossovers: keep triage (Bet 1), courtroom (Bet 2) and stock exchange (Bet 3). Harvest the flight strips, crew personas and "lost ₹" counter; drop missed calls, GeM and the ATC inbox as products.**
- Alternatives: missed-call text-back as the fastest v1.
- Reason: weaker India willingness-to-pay evidence ([04](04-bets.md)).
- Status: PROPOSED.

**2026-12-17 · Every customer-facing message passes through a CA approval queue.**
- Alternatives: auto-send.
- Reason: one wrong supplier message damages trust in the CA's network ([08](08-risks-and-questions.md)).
- Status: PROPOSED.

---

**2026-12-17 (evening) · Owner: no AI wrapper; solve ONE main problem, then build an ecosystem around it.**
- Alternatives: three parallel bets.
- Reason: owner instruction.
- Status: ACCEPTED (owner).

**2026-12-17 (evening) · Owner: no founder-led sales. Distribution must be self-serve or product-led.**
- Alternatives: CA-firm calls (the morning Phase 0).
- Reason: owner instruction. The morning kill rule (5 of 20 CA firms prepay) is withdrawn.
- Status: ACCEPTED (owner).

**2026-12-17 (evening) · Owner: keep the 413 stub files and the animal code; PR 1.1 (cleanup) is dropped.**
- Alternatives: delete them.
- Reason: owner instruction.
- Status: ACCEPTED (owner).

**2026-12-17 (evening) · Owner: tech choice is secondary; pick whatever ships fastest and can be trusted.**
- Status: ACCEPTED (owner).

**2026-12-17 (evening) · Supersedes "Recommend Bet 1, ITC War Room for CA firms". New recommendation: Zoolibots ITC Ledger ([09 Lotus](09-lotus.md)).**
- Alternatives: Courier Court and Receivables Exchange (archived in [04](04-bets.md)); a better 2B matcher alone.
- Reason:
  - Free matchers already exist: GSTN offline tool, CalcGuru, TaxGuru, a Sheets add-on at ₹999/yr, and TallyPrime.
  - None of them tracks supplier fixes across months.
  - The ITC Ledger passes the wrapper test and the owner's five self-serve criteria ([04](04-bets.md) §1–2).
- Status: PROPOSED.

**2026-12-17 (evening) · Free tier runs in the browser, and nudges go out as `wa.me` links from the user's own WhatsApp.**
- Alternatives: server-side uploads; WhatsApp Business API.
- Reason: no install, no API approval, and free users never hand over tax data.
- Status: PROPOSED.

**2026-12-17 (evening) · New kill rule, no sales needed.**
- Rule: over 2 full 2B cycles, kill if fewer than 10% of nudged invoices show up in the next 2B, or if fewer than 1% of cycle-1 users pay by cycle 2. Thresholds are estimates ([04](04-bets.md) §5).
- Status: PROPOSED.

**2026-12-17 (evening) · Three regulatory red lines for the ITC Ledger: never touch money, never call GST APIs or file returns, never pool or score other businesses' data. The supplier reliability score is removed from the plan.**
- Alternatives: leave finance for low-regulation problems such as missed calls and reviews.
- Reason:
  - The owner raised regulatory risk.
  - The ITC Ledger stays in the "tool on the user's own files" zone ([10](10-regulation.md)).
  - The non-finance options have weaker willingness to pay and face Meta's free AI.
- Status: PROPOSED. Needs a 1-hour review by a CA or lawyer before launch.

**2026-12-17 (late) · Owner approved trying ITC Ledger Phase 1.**
- Builder executes [10 Phase 1 plan](10-phase1-plan.md) as 5 PRs, and [07](07-roadmap.md) is rewritten to match.
- Status: ACCEPTED (owner).
