# 04 · Bets v2: one problem, then an ecosystem

[← Brain map](README.md) · Prev: [03 Competitors](03-competitors.md) · Next: [05 Decision](05-decision.md)

**Revised 2026-12-17 on the owner's answers:**

- "Don't want another AI wrapper. Solve ONE main problem, then create an ecosystem around it."
- No sales calls.
- Keep the stub files.
- Tech doesn't matter, as long as it ships fast and can be trusted.

The morning bets are kept in [Archived](#archived-morning-bets-2026-12-17) at the bottom, with the reasons they were rejected.

"E#n" points to problem n in [`filling.md`](../../.team/results/filling.md) §E. Estimates are labelled.

---

## 1. What an "AI wrapper" is, from first principles

**Definition.** An AI wrapper is a product whose main output comes from a general-purpose model that someone else owns. Two consequences follow:

- Switch the model off and the product stops working.
- A better model, or a free chatbot, gives the user the same output.

Zoolibots v4.1 fits that definition. A run sends ACTION.md + SKILL.md to an LLM and returns its text ([01 Truth](01-truth.md)).

**What protects a product from being a wrapper.** A product earns money for long only if it holds something the model provider can't copy:

1. **Its own engine.** The core result comes from rules or code the team owns, and it still works with the LLM turned off.
2. **Ground truth.** Anyone can check the output against an outside record, such as a government return, a bank credit or a courier refund.
3. **A system of record.** The product keeps state that grows every month, and the user would lose that history by leaving.
4. **A data network effect.** Each new user makes the product better for existing users.
5. **A recurring workflow.** The product sits inside a deadline-driven cycle the user can't skip.

**The test.** A product is not a wrapper if it passes **#1 and at least two of #2–#5.**

| Candidate | #1 Own engine | #2 Ground truth | #3 System of record | #4 Network effect | #5 Recurring workflow | Verdict |
|---|---|---|---|---|---|---|
| Zoolibots v4.1 (skills + actions) | ✗ | ✗ | ✗ | ✗ | ✗ | **Wrapper** |
| Bet 1 as first written (ITC War Room) | ✓ deterministic matcher | ✓ next month's GSTR-2B | ✓ recon history per GSTIN | ✓ supplier graph (later) | ✓ 2B arrives every month | **Not a wrapper** |
| Bet 2 (Courier Court) | ✓ weight and scan audit | ✓ refund credited | ✓ claims history | ✓ win-rate map | ✓ daily | **Not a wrapper** |
| Bet 3 (Receivables Exchange) | ✓ ageing + reminder rules | ✓ payment arrives | ✓ payment history per buyer | ~ payment score (needs pooling) | ✓ weekly | **Not a wrapper** |

All three bets survive the test. The morning plan already gave the LLM a minor role in Bet 1: "the LLM only explains the hard residue" ([archived Bet 1](#archived-morning-bets-2026-12-17)). The wrapper problem lies in today's codebase, not in the bets. The owner's other two answers, no sales and one hub problem, are what change the plan.

---

## 2. Finding the ONE main problem

### Owner's criteria (pass/fail)

A. No sales calls from the owner.
B. The user finds the product alone, through search or because it spreads inside a platform they already use.
C. The user sees value within 5 minutes.
D. The user pays or upgrades without talking to anyone.
E. The product can become the hub that other modules plug into.

### What the research changed: free matching already exists

Comparing 2B with the purchase register is a commodity. Free options already include:

- the government's Matching Offline Tool ([GSTN PDF](https://tutorial.gst.gov.in/downloads/matchingtool.pdf));
- TaxGuru's free Excel utilities ([TaxGuru](https://taxguru.in/goods-and-service-tax/gstr-2b-books-reconciliation-free-excel-based-automation-tool.html));
- CalcGuru's in-browser tool. Its matcher ignores "spaces, slashes, dashes and leading zeros", says "Your files never leave your browser", and builds a copyable follow-up list per supplier ([CalcGuru](https://calcguru.in/?p=11126));
- a Google Sheets add-on, free up to 200 invoices a month, with Pro at "unlimited invoices for ₹999 a year" ([Workspace Marketplace](https://workspace.google.com/marketplace/app/gstr2b_reconciler/1005859264831));
- TallyPrime's built-in GSTR-2B reconciliation ([Tally help](https://help.tallysolutions.com/india-gst-status-gstr-2b-reconciliation-tally-2/)).

**Inference.** Nobody pays for matching alone, and the price anchor for self-serve matching is ₹999 a year. Selling "better matching" would be a feature, not a business.

### Where every free tool stops (5 Whys)

1. **Why do businesses lose input tax credit (ITC) they paid for?** The supplier didn't upload the invoice, or uploaded it wrong, so it never reaches the buyer's 2B.
2. **Why doesn't the supplier fix it?** Supplier and buyer usually lose the credit together. The supplier doesn't know which invoices are missing, and nobody keeps asking.
3. **Why doesn't the buyer keep asking?** Building the list takes hours. CAs say they won't chase: "It is not our work to do followup... clients on their own avoid it" (E#2).
4. **Why does the problem repeat?** No free tool remembers who was asked, for which invoices, or whether the fix appeared in the next 2B. CalcGuru's guidance is to "upload the new GSTR-2B and register" the next month, starting from zero ([CalcGuru](https://calcguru.in/?p=11126)).
5. **Why does that matter?** Unmatched invoices roll forward month after month until a time limit kills the credit. A separate clock adds pressure: under Rule 37, the buyer must reverse ITC on any invoice left unpaid for 180 days ([CBIC Rule 37](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter5/rule37_v1.00.html)).

**The ONE main problem:** *GST credit is stuck with suppliers, and nobody tracks each stuck rupee until it is recovered.*

The product that solves it is an **ITC Ledger**. It is a running record of every purchase invoice's credit status: `IN 2B` / `MISSING` / `CHASED` / `FIXED` / `AT RISK (time limit)`. It carries forward month to month, and each new 2B checks it against the government's record.

### Jobs to be done

"When my 2B lands each month, tell me which suppliers still owe me credit and how much. Let me nudge each of them in one tap from my own WhatsApp. Next month, show me what came back, so I stop losing credit to forgotten invoices."

### First principles: why the ledger passes the owner's criteria

| Criterion | How the ITC Ledger passes |
|---|---|
| A. No sales | It is free, self-serve and runs in the browser. The upgrade happens inside the product |
| B. Found alone | It spreads inside WhatsApp: every nudge a user sends reaches a supplier who is also a GST-registered buyer with suppliers of their own (growth loop below). Search is the second channel |
| C. Value in 5 minutes | The user drops in the 2B JSON/Excel and a register export, then sees **₹ credit stuck, by supplier** with a WhatsApp button per supplier |
| D. Pays alone | Next month the user returns and the ledger shows what came back. Keeping that history and chasing again needs the paid plan |
| E. Hub | The ledger is the system of record that every later module reads from or writes to (ecosystem below) |

### Inversion: how this still earns ₹0

- Competing on matching accuracy against free tools.
- Making free users upload tax data to our server before they trust us.
- Needing WhatsApp Business API approval before the first message can go out.
- Relying on SEO alone. Ahrefs found only 1.74% of new pages reached Google's top 10 within a year (6.11% in a cleaner sample) ([Ahrefs](https://ahrefs.com/blog/how-long-does-it-take-to-rank/)).
- Charging before the user has seen one rupee come back.

The plan reverses each of these:

- Matching is free and good enough.
- The free tier runs entirely in the browser.
- Nudges go out as `wa.me` click-to-chat links from the user's own WhatsApp, so no API is needed.
- The supplier loop, not SEO, does most of the acquisition work.
- The upgrade prompt appears only after the ledger shows recovered rupees.

### Steelman and strawman

- **Steelman for a different problem (Bet 2, courier overcharges):** losses are bigger and daily, and a contingency fee answers "nobody pays day one". It fails criterion B, because a courier audit doesn't spread inside any platform, and criterion C, because the user would have to export panel data first.
- **Strawman of the ledger:** "Suppliers will ignore the messages." Some will. Each message comes from their own customer, carries an invoice list they can act on, and links to fix steps. The kill rule below measures the fix rate.

### Pre-mortem: it is Dec 2027 and the ITC Ledger failed

1. Suppliers rarely fixed anything, so no rupees came back and nobody paid.
2. GSTN added supplier nudging to IMS, the portal's Invoice Management System. IMS already shows rejected invoices to the supplier for correction in GSTR-1A ([ClearTax](https://cleartax.in/s/rejected-invoice-in-ims-gst)). Invoices the supplier never uploaded don't appear in IMS at all, and that gap is our ground.
3. Tally or CalcGuru added month-to-month tracking for free.
4. Supplier pages felt like spam, and users stopped sending them.
5. Trust failed: a small, unknown brand asked people to store tax data on its servers.

Mitigations are in [08](08-risks-and-questions.md).

---

## 3. The ecosystem around the ITC Ledger

The ecosystem is built as rings around one core. Each ring makes the core harder to leave.

| Ring | Pieces | Why it makes the core stickier (second-order effect) |
|---|---|---|
| **Core: ITC Ledger** | Invoice-level credit status that carries forward each month and is checked against every new 2B | Each month of history raises the cost of switching. Leaving means losing track of rupees you are owed |
| **Ring 1: Data in** | 2B JSON/Excel; register exports from Tally, Busy, Zoho Books and Vyapar; IMS action file; GSTIN status lookup | Each import format added removes a reason to stay on a free tool |
| **Ring 2: Actions** | Supplier nudge (wa.me, then email); IMS accept/reject/pending suggestions; **payment hold list** (don't pay suppliers whose invoices are missing); **Rule 37 180-day clock** on unpaid invoices ([CBIC](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter5/rule37_v1.00.html)); a 3B-ready ITC summary | The ledger moves from a report the user reads to decisions the user acts on, so the product becomes part of how they pay suppliers |
| **Ring 3: Network** | Supplier pages that turn suppliers into users; an opt-in **supplier reliability score** built from pooled fix rates (legal review first); a CA view of many client GSTINs | Each user adds suppliers to the graph, which gives a real data network effect. CAs bring many GSTINs without a sales call |
| **Ring 4: Platform** | MCP tools (`itc_stuck`, `supplier_status`) so Claude or ChatGPT can query the ledger; CLI batch runs for CA offices; message templates by language and state; partner listings in the Workspace Marketplace and the Tally ecosystem; affiliate links for CA YouTubers | Other tools build on our data. Each partner listing is a distribution channel we don't have to staff |

### Existing assets become plumbing, not the product

- **Credit ledger:** meters paid actions (ledger months, nudges, GSTIN slots) and refunds failed runs, as it already does ([01](01-truth.md)).
- **MCP server:** becomes the Ring 4 interface, so the ledger is queryable from any AI assistant. No Indian GST tool offers this ([03](03-competitors.md)).
- **CLI:** batch runs for CA offices (`zoolibots itc <folder>`).
- **Skills library:** source text for message templates, fix-step pages and help content, and the material for SEO pages. It supports the product; customers don't pay for it.
- **Animal personas and stub files:** kept, per the owner's decision. They stay out of the ITC Ledger's user journey.

---

## 4. Self-serve growth engine

```
Search / YouTube / ICAI AI use-case page / Workspace Marketplace
        │
        ▼
Free checker (runs in browser, files never leave the device)
        │  5 min: "₹2.4L credit stuck across 17 suppliers"   (example figures)
        ▼
"Nudge on WhatsApp" per supplier → wa.me link with a pre-filled message
        │  sent from the user's OWN number, linking to a supplier page
        ▼
Supplier page: "Invoices 2526/114, 2526/131 are missing from your GSTR-1.
               Here is how to add them in GSTR-1A / next GSTR-1."
               + "Check whether YOUR suppliers owe you credit (free)"   ← viral step
        │
        ▼
Next month, the 14th (2B day): reminder email/WhatsApp → user re-uploads
        │
        ▼
CONVERSION MOMENT: "9 of 14 nudged invoices are now in your 2B (₹78k back).
                    5 still missing. Keep your ledger and nudge again → Pay"
```

### Evidence that people look for this

- Major vendors publish GSTR-2B vs purchase-register guides: ClearTax ([guide](https://docs.cleartax.in/product-help-and-support/for-small-businesses/gst-compliance/gstr-3b/gstr-2b-vs-purchase-register-reconciliation-a-step-by-step-guide)), Tally ([guide](https://tallysolutions.com/gst/gstr-2b-reconciliation-mismatches-how-to-fix/)) and Sovos ([wiki](https://sovos.com/in/wiki/knowledge-base/introduction-to-gstr-2b-reconciliation/)).
- Individual CAs publish free utilities and YouTube walkthroughs, and ICAI lists several CA-built reconciliation tools on its AI use-case portal ([ICAI](https://ai.icai.org/usecases_details.php?id=183)).
- Hindi tutorials target "no paid software" searchers ([Recapio digest](https://recapio.com/digest/gstr-2b-reco-10-min-men-siikhen-excel-kaa-secret-tip-no-paid-software-needed-by-accounts-advice)).
- Inference: that much competing content implies steady search demand.
- **We have no search-volume numbers**, because no keyword tool was available. Pull Google Keyword Planner or Search Console data in Phase 1 (task 1.9).

### Why the supplier loop beats SEO for a new domain

Every active user sends nudges to several suppliers. Each supplier is a GST-registered business that buys from its own suppliers. Distribution therefore rides on WhatsApp and the B2B supply chain, and needs no ranking.

The loop's strength K = (suppliers nudged per user) × (share who open the page) × (share who run their own check). With 10 × 50% × 5% (all estimates), K = 0.25. The loop adds about one user for every four, so it amplifies other channels but can't grow on its own. The kill rule measures the real K.

### Pricing (estimate, to test with live checkout)

| Plan | Contents | Price |
|---|---|---|
| **Free** | Unlimited checks, nudges and supplier pages; no history | ₹0 |
| **Ledger** | 1 GSTIN; carry-forward history, fix tracking, 180-day clock, payment hold list | ₹1,499/yr |
| **CA** | 25 GSTINs + multi-client view | ₹7,999/yr |

Anchors:

- The ₹999/yr Sheets Pro tier for matching alone.
- Recon tools at "5k to 10k" a year, quoted by CAs (E#1).

Payment goes through Razorpay Checkout or a payment link, with no human involved.

---

## 5. Kill rule that needs no sales calls

The rule covers the first **two full 2B cycles after launch**: the checker's launch date plus about 8 weeks. All thresholds are estimates.

| Metric | Pass | Kill or rethink |
|---|---|---|
| Completed free checks (all channels) | ≥ 500 | < 150 → distribution failed |
| Checks that send ≥ 1 nudge | ≥ 30% | < 10% → nudging isn't valued |
| Nudged invoices that show up in the next 2B (fix rate) | ≥ 25% | < 10% → no rupees come back, so the core promise fails |
| Supplier-page visits that start their own check | ≥ 3% | < 1% → no loop. Fall back to SEO + marketplace only |
| Cycle-1 users who pay by the end of cycle 2 | ≥ 3% | < 1% |

The paid threshold comes from published benchmarks. A 2026 study of 200 B2B products reports a median freemium conversion of 8% within 6 months, and a quarter of products convert under 2.5% ([ChartMogul](https://chartmogul.com/reports/saas-conversion-report/)). Older guidance calls 3–5% good ([Crazy Egg](https://www.crazyegg.com/blog/free-to-paid-conversion-rate/)).

**Decision rules:**

- If the fix-rate test fails, the ITC Ledger dies whatever the traffic looks like.
- If only distribution fails, run one more cycle with a different channel before killing.

---

## Archived: morning bets (2026-12-17)

These are the bets as written before the owner's answers.

**Why each was rejected:**

- **Bet 1 (ITC War Room for CA firms):** it relied on founder-led CA sales, and its matching core is commoditised. Its tracking-and-chase half survives as the ITC Ledger.
- **Bet 2 (Courier Court):** it needs courier panel access and doesn't spread inside a platform, so it fails criteria B and C. It stays the fallback if the fix-rate kill test fails.
- **Bet 3 (Receivables Exchange):** every billing app already sends payment reminders. Dunning messages to buyers make the sender's brand unwelcome, so the loop works against us. The 43B(h) letter survives as a possible later module.

### Bet 1 · ITC War Room: hospital triage on top of GSTR-2B + Tally + WhatsApp

**One line:** a triage board for CA firms. Each client GSTIN is a hospital bed, each invoice that doesn't match GSTR-2B is a patient, and Zoolibots treats the patients by matching the books and chasing the supplier on WhatsApp. When a supplier fixes their filing, the patient is discharged and the board shows ₹ ITC recovered.

**Built on:** GSTR-2B files from the GST portal, Tally purchase-register exports, and WhatsApp messages from the CA's own number. **Zoolibots assets:** the `tax-prep`, `bookkeeping` and `invoicing` skills give the agent its rules. The credit ledger meters each GSTIN-month. The MCP server lets a CA ask their AI assistant "which clients have over ₹50k ITC at risk?". The CLI batch-runs a folder of client files.

**The crazy part (moat):** every CA firm's runs feed a **supplier compliance graph**: which supplier GSTINs repeatedly upload late or wrong invoices, seen across many firms. After 50 firms join, Zoolibots can warn a CA before they buy from an unreliable supplier. No single CA firm can build that. This is an inference. It needs a legal and privacy check before any data is shared across firms.

- **First principles**
  - CAs already bill this work as a separate fee. The quotes: "1500-2500" for four quarterly recons, and an article assistant losing "the whole day" each cycle (E#1).
  - The 2B lands on a fixed day (the 14th, per the same thread), so demand repeats monthly.
  - The inputs are files CAs already download.
  - Value is counted in rupees of ITC.
- **Steelman**
  - One sale brings many GSTINs, and India has 98,967 CA firms ([Careers360/ICAI](https://finance.careers360.com/articles/icai-student-and-member-report-2025)).
  - Incumbents are "not 100% accurate" ([reddit](https://www.reddit.com/r/IndiaTax/comments/1pbtwoa/gst_reconciliation_how_painful_is_it_for_you/nrsy302/)).
  - Nobody automates supplier follow-up, which CAs skip because "clients on their own avoid it" (E#2).
  - It is file in, file out, so no OAuth integrations need building.
- **Strawman**
  - "It's just Excel VLOOKUP." Partly true. The fuzzy invoice-number cases ("25-26/xyz" vs "2526/xyz", E#1) and the supplier chase are what break VLOOKUP.
- **Inversion: how it earns ₹0**
  - Selling to SMB owners directly instead of CAs.
  - Pricing above the CA's own fee.
  - Shipping one wrong match that costs a client ITC.
  - Asking CAs to install a server.
- **Pre-mortem: it is Dec 2027 and it failed**
  - Clear or TaxOne shipped better matching.
  - CAs refused to upload client data.
  - WhatsApp templates were rejected.
  - The founder built for 8 weeks without selling.
  - The 413 stub files scared off a technical CA partner.
- **Second-order effects**
  - Thousands of suppliers receive "you're missing from 2B" messages carrying the Zoolibots footer, which is free reach to SMBs.
  - CAs become the reseller channel for bets 3 and 2.
  - The risk: an accuracy failure spreads through CA WhatsApp groups just as fast.
- **Assumption audit**

  | Assumption | Status |
  |---|---|
  | CAs pay a vendor for work they bill clients for | **unverified, riskiest** |
  | Deterministic + fuzzy matching beats incumbents on real data | unverified |
  | Suppliers fix filings after a nudge | unverified |
  | 2B on the 14th | verified (CA quote) |
  | ₹149–199 per GSTIN-month is acceptable | estimate |

---

### Bet 2 · Courier Court: a courtroom docket on top of Shiprocket / Delhivery / Meesho panels + Shopify

**One line:** every rupee a courier or marketplace took from a D2C brand becomes a court case. Zoolibots acts as the lawyer: it builds the evidence file (packing photo, dead weight vs charged weight, tracking scans showing the fake delivery attempt), files the claim before the window closes, and stamps the result WON, LOST or APPEALED. The brand pays a share of what's recovered.

**Built on:** courier and aggregator panels, Shopify order data, WhatsApp for buyer NDR (non-delivery) confirmations. **Zoolibots assets:** the `fulfillment` and `marketplace-listings` skills. The credit ledger gets a new mode: contingency fees as a % of ₹ recovered.

**The crazy part (moat):** a **win-rate map** per courier, dispute type and hub. Over time it shows which arguments win against which courier, which no single seller can see.

- **First principles**
  - Losses arrive daily and in rupees: "15 weight discrepancies in a single day" (E#5); logistics rose to "30-40% of total revenue" (E#6).
  - A contingency fee removes the budget objection that 59% of MSMEs cite ([NASSCOM-Meta](https://about.fb.com/news/2024/06/new-insights-to-help-indias-msmes-use-ai-to-drive-growth/)).
  - Claim windows are short, and Shiprocket auto-accepts a charge after 7 working days (search-summary, E#5). Speed is the product.
- **Steelman**
  - It answers "nobody pays day one" better than any other bet: the first payment comes out of money the seller had already written off.
  - A paid recovery service is already being offered on Reddit (E#6).
- **Strawman**
  - "Couriers will just reject automated claims." Some will. The evidence file is the product, and wins are measurable.
- **Inversion: how it earns ₹0**
  - No access to panels or APIs.
  - Claims filed without photo evidence.
  - Contingency on small amounts that doesn't cover the work.
  - Brands that churn or shut down (E#6 shows brands dying from these very costs).
- **Pre-mortem**
  - Aggregators changed their dispute flows or blocked automation.
  - Most recoverable money sat in claims that needed physical proof we couldn't get.
  - GoKwik or Shiprocket bundled an "auto-dispute" feature.
  - Collecting a % of refunds from brands turned into chasing our own receivables.
- **Second-order effects**
  - Couriers may tighten weighing, which cuts the overcharges but also our revenue.
  - Brands share wins in founder communities, a strong word-of-mouth loop.
  - Aggregators may treat us as hostile and restrict access.
- **Assumption audit**

  | Assumption | Status |
  |---|---|
  | Claims can be filed programmatically or with light human ops | **unverified, riskiest** |
  | Win rate is high enough for contingency to pay | unverified |
  | Brands share panel logins | unverified |
  | Daily overcharges | verified (E#3, E#5) |

---

### Bet 3 · Receivables Exchange: a stock-exchange terminal on top of Tally + UPI + WhatsApp, with a 43B(h) circuit breaker

**One line:** every customer who owes money is a stock on a trading terminal, and the price falls as their invoices age. Zoolibots trades on the owner's behalf: WhatsApp reminders with a UPI link on day 1, 7 and 14. When a buyer crosses the legal limit, a **circuit breaker** fires and sends a polite letter. The letter explains that under Section 43B(h), a buyer who pays a registered micro or small supplier late cannot deduct that expense until the year they actually pay (15 days without a written agreement, at most 45 with one). The law becomes a collection tool.

**Built on:** Tally ledgers (exports), UPI payment links, the owner's WhatsApp. **Zoolibots assets:** the `invoicing` skill already holds a reminder cadence. The `cash-flow-forecast` action spec covers the weekly cash view. The credit ledger meters reminders.

**The crazy part (moat):** a **payment-speed score** per buyer GSTIN, pooled across sellers, works like a small credit bureau for B2B trade. It needs scale and a legal review before any data is pooled.

- **First principles**
  - ₹22,097 cr is outstanding in MSE delayed-payment cases ([KNN](https://knnindia.co.in/news/newsdetails/msme/delayed-payments-remain-a-big-challenge-for-msmes-mos-karandlaje)).
  - "45 days quietly becomes 70" (E#14).
  - 43B(h) took effect 1 Apr 2024 ([ClearTax](https://cleartax.in/s/section-43bh-of-income-tax-act)).
  - Cash arriving faster is the most visible ROI an owner can get.
- **Steelman**
  - It has the biggest pain pool of the three.
  - The legal lever is unique and costs nothing to use.
  - It works for any B2B MSME on Tally, and Tally claims 2.7M+ businesses ([Tally](https://tallysolutions.com/business-guides/why-businesses-trust-tallyprime/)).
- **Strawman**
  - "Owners won't risk annoying clients." True for big clients. That is why the approval queue and tone control are core features.
- **Inversion: how it earns ₹0**
  - Auto-sending aggressive messages.
  - Requiring live Tally ODBC on day one.
  - Competing with free reminder features in billing apps.
  - Selling a ₹299 app to owners who won't pay for software (E#18 shows a ₹299 launch with zero paying users).
- **Pre-mortem**
  - Proof that owners will pay for software here stayed weak (E#14 found no software spend beyond one vendor's self-reported claim).
  - Billing apps added reminders for free.
  - Owners never connected Tally.
  - 43B(h) letters annoyed buyers, and sellers turned the feature off.
- **Second-order effects**
  - Buyers start paying registered MSMEs first, which nudges more suppliers to register on Udyam.
  - It could invite pushback from big buyers.
- **Assumption audit**

  | Assumption | Status |
  |---|---|
  | Owners pay ₹1,499/mo for dunning (proposal in E#14) | **unverified, riskiest** |
  | 43B(h) rules as summarised | verified via secondary tax sources; confirm with a CA |
  | Tally export is enough for v1 | unverified |

---

### Scores (judgment, 1–5)

| Criterion | Bet 1 ITC War Room | Bet 2 Courier Court | Bet 3 Receivables Exchange |
|---|---|---|---|
| Pain severity | 4 | 5 | 5 |
| Willingness to pay on day one (proof money is spent) | 4 (CAs bill it; salaries) | 5 (contingency; staff hired) | 3 (weak software spend) |
| Distribution | 5 (1 CA → many GSTINs) | 3 (founder communities) | 3 (direct to owners, or through CAs later) |
| Build time for a paid v1 | 4 (files only) | 2 (panel access, claim flows) | 4 (Tally export + WhatsApp) |
| Moat | 4 (cross-firm supplier graph) | 3 (win-rate map) | 4 (payment-speed score, needs scale) |
| **Total / 25** | **21** | **18** | **19** |

Decision: [05 Decision](05-decision.md).

---

### Crossovers that lost, and what to harvest

| Designer crossover | Why it lost | Harvest into the winning bet |
|---|---|---|
| Flight black box × phone line (missed calls) | Pain evidence is mostly global (E#17), India willingness to pay is unverified, and it overlaps Meta's free WhatsApp Business AI ([Meta](https://about.fb.com/news/2026/05/introducing-business-ai-on-whatsapp-for-small-businesses-in-india/)) | The "lost ₹ this week" counter, and owner-set values that turn counts into rupees |
| Heist board × GeM tenders | Spend is real but small (₹12k–30k/yr alerts, search-summary), the buyer is often a consultant, and bid prep involves heavy document work | **Personas as a visible crew:** the 10 animals become the named agents on the War Room board (Owl reconciles, Bee chases, Black Swan flags risk), which gives the personas a job |
| Air-traffic control × WhatsApp inbox | Weak willingness to pay (E#18: zero paying users at ₹299) | **Flight strips** as the visual pattern for the approvals queue (states: DRAFTED → APPROVED → SENT → READ → FIXED) |
