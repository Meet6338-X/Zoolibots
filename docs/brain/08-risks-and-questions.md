# 08 · Risks and open questions

> **Out of date (2026-12-17 evening):** this doc assumes the CA-firm, sales-led plan. Use [09 Lotus](09-lotus.md) for the current product and Phase 1. This doc gets revised after the owner approves 09.

[← Brain map](README.md) · Prev: [07 Roadmap](07-roadmap.md) · Log: [decisions.log](decisions.log.md)

## Pre-mortem: December 2027, the ITC War Room failed. Why?

| Likely cause | Early signal | Mitigation |
|---|---|---|
| We built for 8 weeks and sold to nobody; the repo history shows this pattern ([01](01-truth.md)) | Phase 0 runs past 1 week with fewer than 10 calls | The paying-firm count is the only progress metric. Hold features until the Phase 0 predicate passes |
| A wrong match cost a client ITC, and the CA warned their WhatsApp group | Override rate above 5% | Deterministic matching first, a reason on every line, a CA approves every send, and every override becomes a test case |
| Clear or Vyapar TaxOne shipped better matching, bundled for free | Prospects say "my tool does this now" | Compete on the chase loop and on verified "FIXED in next 2B" proof, and keep the per-GSTIN price low |
| CAs refused to upload client data | More than 30% of calls raise data trust | Self-host and local CLI mode (Apache-2.0), deletion on request, a written policy. Check DPDP Act duties before launch (not researched yet) |
| Getting 2B data blocked scale | CAs complain about downloading files per client | v1 accepts the files CAs already download. Look at GSP API partners only after 30 paying firms (access terms unverified) |
| WhatsApp templates were rejected or numbers were flagged | Template rejection or low delivery rate | Utility category, sends from the CA's own number, rate limits, email fallback. Utility messages cost ~₹0.115–0.145 each ([Meta pricing](https://developers.facebook.com/docs/whatsapp/pricing/)) |
| The price was too low to fund support | Support hours per firm above revenue per firm | A minimum pack size. Raise the price once firms see ₹ recovered |
| The founder drifted back to adding skills | New skill PRs before 40% PMF | Feature freeze outside the wedge (`the-unicorn`: one indispensable feature) |
| The repo's padding cost trust with technical partners | A partner asks about the stubs or the commit history | Delete the stubs in PR 1.1 and stop backdated commits |
| The cross-firm supplier graph broke confidentiality | n/a | Do not build it before a legal review and explicit opt-in |

## Inversion check

Here is what would guarantee failure: sell to SMB owners directly, charge more than the CA's own fee, auto-send messages without approval, require installation, and add a fourth workflow before the first one retains. The roadmap avoids each of these.

## Open questions only the owner can answer

1. **Network:** do you or anyone on the team know CA firms personally? Any D2C founders? Your answer sets the order of bets 1 and 2.
2. **Sales time:** will you personally hold 20–30 calls or demos in the next 2 weeks? Phase 0 can't happen without that.
3. **Cleanup:** may builder delete the 413 stub files and the animal CRUD (PR 1.1)? Will you stop generating backdated commits?
4. **Positioning:** should the README lead with the ITC War Room and move "66 skills" under a "library" heading?
5. **Data:** are you willing to process client GST data in the cloud, or should v1 run locally or self-hosted only?
6. **City and language:** which city do we start in? Do CAs there prefer Hindi, Gujarati, Marathi or English material?
7. **Payments:** do you already have a Razorpay account (KYC done) for payment links?
8. **Later budget:** is there budget for a GSP or API partner if file upload becomes the bottleneck?

## Assumptions still unverified (riskiest first)

1. CA firms will pay a vendor for recon they already bill their clients for.
2. Our matcher beats their current tool on real data.
3. Suppliers fix their filings after a nudge.
4. ₹149–199 per GSTIN-month is acceptable. This price is an estimate.
5. Figures marked "search-summary" in [`filling.md`](../../.team/results/filling.md) are accurate. Open those pages before quoting them in sales material.
