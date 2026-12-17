# 10 · Regulation check from the ground up

[← Brain map](README.md) · Product under test: [09 Lotus: ITC Ledger](09-lotus.md)

**Owner's concern (2026-12-17):** a finance product could run into many regulatory issues. The owner says the best product saves or earns money, saves time, makes work easier for businesses such as factories, and keeps subscribers happy.

**Method:** first principles plus inversion. No new web research was done (owner override). Every legal point below is **my inference, to be checked by a CA or lawyer before launch**. None of it is verified legal advice.

## First principles: what gets a finance product regulated in India

Regulators step in when a product does one of these five things:

1. **Holds or moves other people's money**: payments, escrow, wallets, collections. Regulated by RBI.
2. **Lends or finances**: loans, BNPL (buy now, pay later), invoice discounting. Regulated by RBI (NBFC licence) or through TReDS, RBI's invoice-discounting platforms.
3. **Advises on investments**: regulated by SEBI.
4. **Acts as the taxpayer's agent towards the government**: filing returns or calling the GST system's APIs. API access needs GSP (GST Suvidha Provider) status, and filing needs the taxpayer's login.
5. **Collects, shares or scores data about third parties**: covered by the DPDP Act (India's data protection law). Credit scores fall under credit-information rules.

A product that only **reads files the user already downloaded and shows them the result** does none of these five things. Tally, Excel templates and the GST portal's own offline matching tool all work this way.

## ITC Ledger, feature by feature

| Feature | Risk trigger touched | Risk (inference) | What we do |
|---|---|---|---|
| Free check in the browser on the user's own files | None. Files never leave the device | **Low** | Keep it this way |
| Show "₹ stuck by supplier" | Could be read as tax advice | **Low.** It's software output, and the user and their CA decide what to claim | On-screen line: "Check before filing; your GSTR-2B is the final word" |
| WhatsApp nudge from the user's own number (`wa.me`) | Spam or bulk-messaging rules | **Low.** One person messages their own supplier | No bulk sending from our servers in v1 |
| Supplier page listing that supplier's missing invoices | Sharing a buyer's data | **Low.** The supplier issued those invoices, and the page shows nothing else | Signed link, shows only that supplier's invoices, expires |
| Paid plan saves history on our server | DPDP Act. A sole proprietor's GSTIN contains their PAN, which is personal data | **Medium** | Privacy policy, data stored in India, delete on request, minimal fields, encryption. Check current DPDP Rules with a lawyer |
| Payment through Razorpay | Payments | **Low.** Razorpay is the licensed party and we never hold money | Never route money through our own accounts |
| Rule 37 180-day clock, payment hold list | Advice | **Low.** Date arithmetic on the user's own data | Show it as a reminder, not an instruction |
| Calling GST APIs directly | GSP licensing, taxpayer OTP | **High** | **Don't build it.** Users bring their own downloaded files |
| Filing returns for users | Agent or CA practice rules | **High** | **Don't build it.** Leave filing to the user or their CA |
| Pooled "supplier reliability score" across users | DPDP, defamation, closeness to credit information | **High** | **Removed from the plan** unless a lawyer clears it ([09](09-lotus.md) P8 #5) |
| Archived Bet 3: chasing other businesses' debts, buyer payment scores | Recovery-agent practices, credit information | **High** | Stays archived |
| Lending, invoice financing, holding money | RBI licences | **Very high** | Never |

**Verdict (inference):** the ITC Ledger sits in the lowest-risk corner of finance. It is a tool that reads the user's own records, as Tally and Excel do. It stays there as long as we follow three red lines:

- never touch money;
- never call government APIs or file returns;
- never pool or score other businesses' data.

## Owner's test: does it deliver what a happy subscriber wants?

| Owner's value | How the ITC Ledger delivers it | Evidence |
|---|---|---|
| **Saves money** | Recovers GST credit that is otherwise lost; credit is cash the business already paid | CAs and accountants already spend paid time on this ([02](02-problem-bank.md) #1, #9) |
| **Earns money** | Indirectly: better cash flow, and the business stops paying suppliers who haven't filed | Inference |
| **Saves time** | Turns a day of matching ("used to take an article assistant the whole day") into a 5-minute file drop plus one-tap nudges | [02](02-problem-bank.md) #1 |
| **Convenient** | No install, no signup, no API keys; runs on files they already download | [09](09-lotus.md) |
| **Fits businesses and factories** | Manufacturers buy raw materials from many suppliers, so more of their GST credit is at stake | Inference. Test this by tracking which business types run checks |
| **Happy subscriber** | Each month they see "₹X came back this month", a number that justifies renewing | North Star in [09](09-lotus.md) |

## Steelman: should we leave finance altogether?

**The argument for leaving:** non-finance problems such as missed calls, review replies and no-shows carry almost no regulatory risk.

**The counter:**

- **Willingness to pay is weaker.** In our research, these problems rank in the bottom half of [02](02-problem-bank.md).
- **Meta's free WhatsApp Business AI** competes directly with them ([03](03-competitors.md)).
- **Money is the clearest value story.** "₹78k came back" sells itself in a way "12 reviews answered" doesn't.

**Recommendation:** stay with the ITC Ledger, inside the three red lines above. Before launch:

- one paid hour with a GST-practising CA or lawyer to review this table;
- a privacy policy and terms page, added to Phase 1 PR 5.
