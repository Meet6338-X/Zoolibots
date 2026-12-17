# 05 · Decision: build the ITC War Room first

[← Brain map](README.md) · Prev: [04 Bets](04-bets.md) · Next: [06 Dashboard](06-dashboard.md)

**Status (revised 2026-12-17, evening): SUPERSEDED by [09 Lotus](09-lotus.md).**

The owner's answers changed the plan: no AI wrapper, no sales calls, keep the stub files, tech is secondary. The recommendation is now the **Zoolibots ITC Ledger**. It is a self-serve web page that runs on the user's device. The user drops in a GSTR-2B file and a purchase-register export and sees the rupees of GST credit stuck with suppliers. One tap sends each supplier a nudge from the user's own WhatsApp. Next month's 2B confirms what came back, and keeping that history is the paid upgrade. The CA-firm, sales-led plan below is kept for the record only.

---

~~**Status: PROPOSED.**~~ (original status)

## The call

Build **Bet 1, ITC War Room**: a GSTR-2B reconciliation and supplier-chasing desk for CA firms. **Bet 3, Receivables Exchange,** becomes the phase-3 add-on that CAs resell to their clients. **Bet 2, Courier Court,** is the pivot if the kill rule in [07 Roadmap](07-roadmap.md) fires.

## Why Bet 1 beats the other two

1. **Fastest route to a rupee.** The inputs are files CAs already download (Tally register, 2B). No panel access, OAuth or live sync is needed. That is why Bet 1 can be selling in 2 weeks and Bet 2 can't.
2. **One sale brings many accounts.** A CA firm buys for 30–300 client GSTINs (estimate). Bets 2 and 3 sell to one business at a time.
3. **The money already exists in the buyer's own P&L.** CAs charge clients for this work, about ₹1,500–2,500 for four quarterly recons ([reddit](https://www.reddit.com/r/IndiaTax/comments/1pbtwoa/gst_reconciliation_how_painful_is_it_for_you/nrubdos/)). Our price is a cut of a fee they already collect, not a new budget line.
4. **It uses the assets we have.** It draws on the tax and bookkeeping skills, the ledger, MCP and the CLI ([01 Truth](01-truth.md)).
5. **It opens the other two bets.** A paying CA is the channel to the SMB clients who need Bet 3 ([04 Bets](04-bets.md), second-order effects).

## Why the losers lost

- **Bet 2, Courier Court:** it had the strongest pay-on-day-one story, a contingency fee. It lost on build time. It needs access to each courier panel and its claim flow, and it sells one brand at a time. It stays the backup if CAs say no.
- **Bet 3, Receivables Exchange:** it has the biggest pain pool and a unique legal lever (43B(h)). It lost on proof that owners pay: we found no software spend beyond one vendor's self-reported claim (E#14 in [`filling.md`](../../.team/results/filling.md)). Selling it through CAs later fixes the distribution problem.

## The wedge

- **ICP:** CA firms with 2–20 staff that file monthly GSTR-3B for 30–300 client GSTINs (estimate) and still reconcile 2B in Excel. India has 98,967 CA firms ([ICAI report via Careers360](https://finance.careers360.com/articles/icai-student-and-member-report-2025)).
- **First 3 paid workflows**
  1. **Reconcile.** Upload the Tally purchase register and the 2B. Get back matched, mismatched and missing lists, a match reason on every line, and **₹ ITC at risk**, in the Excel layout CAs already use. Matching is deterministic first: GSTIN + amount + date window + invoice-number normalisation. The LLM only explains the hard residue.
  2. **Chase.** For each supplier GSTIN with missing invoices, Zoolibots drafts a WhatsApp or email message. The CA approves it in a queue before it sends. Replies are tracked, and the next 2B shows which items were fixed.
  3. **Report.** A one-page monthly client PDF showing ITC claimed, at risk and recovered. It helps the CA justify the fee and puts our brand in front of SMB owners.
- **Pricing (estimate, to test in Phase 0)**
  - **Rate:** ₹149–199 per GSTIN-month, about 20–35% of what the CA already charges for this work.
  - **Prepaid packs:** ₹1,990 for 10 GSTIN-months, ₹7,490 for 50.
  - **Payment:** sold through a Razorpay payment link. Razorpay's 2% platform fee applies, and the 90-day zero-fee promo may cover the start ([Razorpay](https://razorpay.com/payment-links/), [fees](https://razorpay.com/blog/upi-charges-explained-mdr-vs-platform-fees/)). The existing ledger debits per run and refunds failures automatically.
  - **Free proof run:** one month's recon for 3 GSTINs, run on the CA's own files.
- **First 10 customers and where they come from**
  1. **Owner's network:** any CA the owner or family already knows. Ask first, because warm intros convert fastest.
  2. **r/CharteredAccountants and r/IndiaTax:** the people who wrote E#1 and E#2 are publicly discussing exactly this. Offer them a free recon on their own files (no spam; reply in-thread with a useful answer).
  3. **One city's CA WhatsApp and LinkedIn circles:** the owner picks the city. Run a live demo on last month's files.
  4. **ICAI branch study circles:** offer a 20-minute talk titled "2B reconciliation in 5 minutes." This channel's feasibility is unverified.

  The target is 20–30 conversations in Phase 0. It takes 5 paid pilots to pass the kill rule, and 10 paying firms to finish Phase 1.

## Kill rule (from `skills/startups/the-unicorn/SKILL.md`: define kill criteria before starting)

If fewer than **5 of 20** CA firms prepay for a pilot after a live demo on their own files, stop Bet 1. Run the same Phase 0 for Bet 2 with 20 D2C founders.
