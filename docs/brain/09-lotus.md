# 09 · Lotus Blossom: one plug-and-use system

[← Brain map](README.md) · Inputs: [04 Bets v2](04-bets.md) · Decision: [05](05-decision.md)

**Owner override, 2026-12-17:** no new research; work from what we already know, time-boxed to 20 minutes. Every fact here comes with a citation in [02](02-problem-bank.md), [03](03-competitors.md), [04](04-bets.md) or [`filling.md`](../../.team/results/filling.md). Prices and thresholds are estimates.

**Technique:** Lotus Blossom.

1. Write the central goal in the middle square.
2. Surround it with eight "petals", the main parts of the answer.
3. Expand each petal into eight ideas.
4. Pick the strongest idea in each petal (★).
5. Assemble the eight picks into one product.

## Centre

|   |   |   |
|---|---|---|
| **P1 Who installs it** | **P2 The one problem** | **P3 Plug-in point** |
| **P8 Ecosystem modules** | **One plug-and-use system a small business installs in 5 minutes and pays for without talking to anyone (not an AI wrapper)** | **P4 Verifiable non-AI engine** |
| **P7 Paywall moment** | **P6 Self-serve growth loop** | **P5 First-5-minute value** |

## The 8 petals × 8 ideas (★ = pick)

### P1 · Who installs it
| # | Idea | Note |
|---|---|---|
| 1 | CA firm partner | High value, but needs sales (owner said no) |
| 2 | ★ **In-house accountant or owner of a GST-registered B2B SMB that buys from many suppliers** | Feels the ITC loss directly; finds the tool through search and supplier nudges |
| 3 | D2C founder | Pain is real (E#3–6), but there's no in-platform spread |
| 4 | Article assistant at a CA firm | Does the work but can't pay |
| 5 | Marketplace seller | Settlement pain, crowded tools |
| 6 | Local service shop owner | Low willingness to pay; Meta's free AI already covers it |
| 7 | Trader on Tally | Overlaps with #2 |
| 8 | Freelance bookkeeper serving 5–20 SMBs | Good second audience, through a CA-lite plan |

### P2 · The one problem
| # | Idea | Note |
|---|---|---|
| 1 | Matching 2B against the purchase register | Commodity: free tools from GSTN, CalcGuru and TaxGuru, plus Tally built-in ([04](04-bets.md)) |
| 2 | ★ **GST credit stuck with suppliers, with no one tracking each rupee until it's recovered** | No free tool tracks across months ([04](04-bets.md) §2) |
| 3 | COD return-to-origin (RTO) losses | GoKwik and Shiprocket already compete |
| 4 | Courier weight overcharges | Needs panel access |
| 5 | Overdue B2B receivables | Billing apps send reminders for free |
| 6 | Tally data entry | Crowded (Suvit, TaxOne) |
| 7 | Compliance calendar | Low willingness to pay |
| 8 | Rule 37 180-day payment clock | Real, but it works better as a module of #2 |

### P3 · Plug-in point (the platform it sits on)
| # | Idea | Note |
|---|---|---|
| 1 | ★ **A web page (installable PWA) that reads files locally: drop in the 2B JSON/Excel and the register export** | Nothing to install, nothing to approve; files never leave the device |
| 2 | Tally add-on (TDL) | Deep integration, but slow and unverified |
| 3 | Google Sheets add-on | A competitor already sells this at ₹999/yr |
| 4 | Chrome extension on the GST portal | Portal terms of service unknown; brittle |
| 5 | WhatsApp Business API bot | Needs Meta approval; Meta's free AI competes |
| 6 | Email forwarding inbox | Weak for structured files |
| 7 | MCP server inside Claude or ChatGPT | Good later channel (P8), not first contact |
| 8 | CLI | Only for CA offices |

### P4 · Verifiable non-AI engine
| # | Idea | Note |
|---|---|---|
| 1 | ★ **A carry-forward invoice ledger: every invoice's status (IN 2B / MISSING / NUDGED / FIXED / AT RISK), checked again against each new 2B** | The government's next 2B is the ground truth |
| 2 | Deterministic matcher (GSTIN + amount tolerance + normalised invoice number) | Necessary, but table stakes |
| 3 | Supplier fix-rate score | Needs data from many users first |
| 4 | Rule 37 180-day clock | Pure date arithmetic, so a module |
| 5 | Time-limit (expiry) flag | Module |
| 6 | Readiness check for the GSTR-3B ITC table | Module |
| 7 | Payment hold list | Module |
| 8 | Using an LLM to read messy invoices | Fails the wrapper test as a core; allowed only as a helper |

### P5 · First-5-minute value moment
| # | Idea | Note |
|---|---|---|
| 1 | ★ **"₹X credit stuck across N suppliers": a big number, then suppliers sorted by ₹, each with a "Nudge on WhatsApp" button** | Value in rupees, plus an action |
| 2 | Match percentage | Abstract |
| 3 | Downloadable Excel of mismatches | Every free tool already gives this |
| 4 | A sample file to try without data | Useful as a fallback (shown as a link) |
| 5 | A video demo | Passive |
| 6 | A health score out of 100 | Not counted in rupees |
| 7 | Count of invoices about to expire | Second line under #1 |
| 8 | Comparison with industry peers | No data yet |

### P6 · Self-serve growth loop
| # | Idea | Note |
|---|---|---|
| 1 | ★ **Supplier loop: a `wa.me` nudge from the user's own number → a supplier page with fix steps → "check whether YOUR suppliers owe you credit"** | Spreads through WhatsApp along the B2B supply chain; estimated K≈0.25 ([04](04-bets.md) §4) |
| 2 | SEO pages for "GSTR-2B reconciliation" | Slow for a new domain (Ahrefs: 1.74–6.11% of new pages reach the top 10 within a year) |
| 3 | Google Workspace Marketplace listing | Cheap second channel |
| 4 | ICAI AI use-case portal listing | CAs read it |
| 5 | Affiliate payouts to CA YouTubers | Paid, needs no sales calls |
| 6 | Posts in r/IndiaTax and r/CharteredAccountants | Content seeding |
| 7 | Monthly 2B-day reminder (the 14th) | Retention, which feeds the loop |
| 8 | Referral credits | Small boost later |

### P7 · Pricing and paywall moment
| # | Idea | Note |
|---|---|---|
| 1 | ★ **Month 2, when the new 2B lands: "9 of 14 nudged invoices came back (₹78k). Keep your ledger and nudge the rest: ₹1,499/yr"** | The user pays after seeing rupees recovered |
| 2 | Paywall on the first check | Kills the 5-minute value moment |
| 3 | Pay per nudge (credits) | Small amounts and friction; credits stay as back-end metering |
| 4 | Contingency fee on recovered ITC | Hard to bill on a tax credit |
| 5 | CA plan, 25 GSTINs at ₹7,999/yr | Second tier |
| 6 | Monthly ₹199 | Offer alongside the annual price |
| 7 | Free up to N suppliers | Confusing |
| 8 | Lifetime deal | Undercuts later revenue |

### P8 · Ecosystem modules that plug in later
| # | Idea | Note |
|---|---|---|
| 1 | ★ **Payment hold list + Rule 37 clock: "don't pay these suppliers yet, and pay those before day 180"** | Ties the ledger into how the business pays suppliers, so it gets used weekly |
| 2 | Import from Tally, Busy, Zoho Books or Vyapar | Ring 1 |
| 3 | IMS accept/reject/pending suggestions | Ring 2 |
| 4 | CA view of many client GSTINs | Ring 3 |
| 5 | Supplier reliability score (opt-in) | Data network effect |
| 6 | MCP tools `itc_stuck`, `supplier_status` | Ring 4 |
| 7 | Receivables chaser built on 43B(h) | Later adjacent wedge |
| 8 | Message templates by language and state | Built from the skills library |

## The assembled product: **Zoolibots ITC Ledger**

1. **Who it's for:** the accountant or owner of a GST-registered B2B small business that buys from many suppliers. Freelance bookkeepers are second.
2. **The problem it solves:** GST credit the business paid for gets stuck with suppliers, and nobody tracks each rupee until it comes back.
3. **Where it runs:** a web page that can be installed as an app (PWA). The user drops in the GSTR-2B JSON or Excel file and a purchase-register export from Tally, Busy or Zoho.
4. **The free check runs on the device:** files never leave it. No account, no install and no API keys are needed.
5. **The engine has no AI:** a deterministic matcher feeds a carry-forward invoice ledger, and the ledger's statuses are checked against each new 2B.
6. **The first 5 minutes:** a large figure, "₹X credit stuck across N suppliers", then a list of suppliers sorted by rupees, each with a "Nudge on WhatsApp" button.
7. **The nudge:** the button opens a `wa.me` link, so the message goes from the user's own WhatsApp with no Business API and no template approval.
8. **The supplier page:** each message links to a page that lists only that supplier's missing invoices, explains how to add them in GSTR-1A or the next GSTR-1, and offers the supplier a free check of their own suppliers.
9. **Monthly return:** on the 14th, when the new 2B is out, a reminder brings the user back. The ledger shows what came back.
10. **The paywall:** keeping the ledger history and nudging again costs ₹1,499/yr per GSTIN or ₹199/mo. A CA plan covers 25 GSTINs for ₹7,999/yr. Payment is through Razorpay Checkout. All prices are estimates.
11. **Paid data:** stored on the existing Postgres. The existing credit ledger meters and refunds usage behind the scenes.
12. **First paid module:** a payment hold list plus a Rule 37 180-day clock.
13. **Later modules:** imports from Tally, Busy, Zoho and Vyapar; IMS suggestions; a CA multi-GSTIN view; MCP tools.
14. **North Star:** ₹ credit recovered per paying GSTIN per month.
15. **Kill test:** fewer than 10% of nudged invoices show up in the next 2B, or fewer than 1% of cycle-1 users pay by cycle 2 ([04](04-bets.md) §5).

## Why it is plug-and-use

- **No install and no signup to start:** open the page and drop in two files you already download every month.
- **No integrations to configure:** no OAuth, no API keys, no WhatsApp Business approval. Nudges go out from the user's own phone.
- **Trust from the first visit:** processing runs in the browser, so free users never hand over tax data. Paid users choose to save their history.
- **Pays without talking to anyone:** Razorpay Checkout at the moment the ledger shows rupees came back.
- **Not a wrapper:** it works with the LLM switched off; its claims are checked against the government's 2B; it builds a system of record month by month; it runs on a monthly cycle; and the supplier graph grows with each user ([04](04-bets.md) §1).

## Phase 1 · 5 PR-sized tasks (2 weeks)

| # | PR | Done when |
|---|---|---|
| 1 | **Parsers:** read GSTR-2B JSON/Excel and the Tally purchase-register Excel export in the browser, with tests on anonymised fixtures | Tests parse 3 real-format fixtures with no unexplained rows |
| 2 | **Matcher + ledger statuses:** deterministic match (GSTIN, ±₹1 per tax head, invoice-number normalisation) giving IN 2B / MISSING per invoice, with ₹ totals by supplier | Table tests cover every edge case from the fixtures; `bun test` passes |
| 3 | **Checker page (PWA):** drop zone → "₹X stuck across N suppliers" → supplier list → `wa.me` nudge button with a pre-filled message → copyable supplier-page link | A new user gets from files to the first nudge in under 5 minutes on a phone and on a laptop |
| 4 | **Supplier page + capture:** public page per nudge showing only that supplier's invoices, fix steps and a "check your suppliers" CTA, with email or WhatsApp capture for the 14th reminder | Page renders from a signed link and holds no other customer data |
| 5 | **Paid ledger + checkout:** Razorpay Checkout → save the ledger to Postgres → re-upload next month marks FIXED or still MISSING, with credit-ledger metering | One test payment completes end to end, and the month-2 re-upload shows FIXED counts |

**Phase 1 done predicate:** the checker is live at a public URL and all 5 PRs are merged. At least 100 free checks have been completed and at least 1 self-serve payment has come in with no human contact (both thresholds are estimates). The stub files and animal code stay, per the owner's decision.
