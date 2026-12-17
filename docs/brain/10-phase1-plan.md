# 10 · ITC Ledger Phase 1: build plan for builder

[← Brain map](README.md) · Product: [09 Lotus](09-lotus.md) · Risks: [10 Regulation](10-regulation.md) · Roadmap: [07](07-roadmap.md)

**Status:** the owner approved a Phase 1 trial on 2026-12-17. Builder can execute this plan directly as 5 PRs, shipped in order, one PR per branch.

## Ground rules

1. **Put all new code in new paths:** `src/itc/`, `web/itc/`, `test/itc/`, `test/fixtures/itc/` and `db/migrations/004_itc_ledger.sql`.
   - **Do not touch, move or delete** any stub file: date-stamped `src/**/*-2026*.ts`, `src/habitat/`, `src/species/`, `src/actions/*-animal.ts`.
   - The only edits allowed in existing files are one `app.route(...)` line in `src/app.ts`, new scripts in `package.json`, and new env keys where `src/env.ts` already reads env vars.
2. **`src/itc/` core files stay pure.** `types`, `normalise`, `parse-*`, `match`, `ledger`, `nudge` and `deadline` must not import from `src/db`, Node built-ins or Hono. The browser bundle and the server then run the same code.
3. **Store money as integer paise** (`number`, ₹1 = 100). Never use floats for amounts.
4. **Use existing tooling:** `bun test`, `oxlint`, `tsc --noEmit`, Postgres via `src/db/client.ts`, and credits via `src/credits/ledger.ts` (`purchase`, `debit` with an idempotency key, `refund`).
5. **No LLM anywhere in Phase 1.** The product must pass the wrapper test ([04](04-bets.md) §1).
6. **Privacy:** the free tier never uploads files. Only paid users send parsed rows (not files) to the server.

### Source confidence

| Item | Status |
|---|---|
| GSTR-2B JSON path `data.docdata.b2b[].inv[]` and keys `ctin`, `inum`, `dt`, `itcavl` | **Confirmed**: several independent parsers use them ([itc-rescue PR #27](https://github.com/arjukjin-cyber/itc-rescue/pull/27), [itc-lock](https://github.com/KedarJ10-design/itc-lock), [Sandbox API reference](https://developer.sandbox.co.in/api-reference/gst/compliance/endpoints/taxpayer/gstr-2b/document)). Some downloads put `docdata` at the top level (itc-rescue) |
| Other 2B JSON keys (`trdnm`, `supprd`, `supfildt`, `typ`, `val`, `pos`, `rev`, `txval`, `igst`, `cgst`, `sgst`, `cess`, `rsn`, `rtnprd`, `items[]`) | **Expected** (from memory, unconfirmed). Assert them against the first real download, and make the parser tolerant (below) |
| 2B Excel headers, and Tally/Busy/Zoho register headers | **Expected.** GSTN publishes no official schema ([gist note](https://gist.github.com/the-solipsist/d60d4ec9dea279406916b604555ac21e)). Match by synonyms, and fall back to a mapping UI |
| Section 16(4) ITC time limit (30 Nov after FY end) | **Expected.** Confirm in the CA review ([10 Regulation](10-regulation.md)) |

**Competitive note:** at least three open-source GitHub projects already reconcile 2B against a register (itc-rescue, itc-lock, itc-guard, linked above). Matching is a commodity. The nudge loop and the carry-forward ledger are the product.

---

## Canonical types (`src/itc/types.ts`)

```ts
export type Paise = number;
export type Period = string;            // "MMYYYY", e.g. "112026"
export type FinYear = string;           // "2026-27"

export interface TaxAmounts { taxable: Paise; igst: Paise; cgst: Paise; sgst: Paise; cess: Paise }

export interface TwoBInvoice extends TaxAmounts {
  supplierGstin: string; supplierName: string;
  invoiceNo: string; invoiceKey: string;   // normalised, see Matching
  invoiceDate: string;                    // ISO yyyy-mm-dd
  invoiceValue: Paise; itcAvailable: boolean; reverseCharge: boolean;
  supplierPeriod: Period | null; supplierFiledOn: string | null; reason: string | null;
}

export interface RegisterInvoice extends TaxAmounts {
  supplierGstin: string; supplierName: string;
  invoiceNo: string; invoiceKey: string; invoiceDate: string;
  supplierPhone: string | null;           // optional column, used for wa.me
  sourceRow: number;                      // 1-based row in the uploaded file
}

export type LedgerStatus =
  | "IN_2B" | "PROBABLE" | "AMOUNT_MISMATCH" | "ITC_BLOCKED"
  | "MISSING" | "NUDGED" | "FIXED" | "AT_RISK";

export interface ParseResult<T> { rows: T[]; skipped: { row: number; reason: string }[]; unsupportedSections: Record<string, number> }
```

---

## PR 1 · Parsers: `feat/itc-parsers`

### Files

- `src/itc/types.ts`
- `src/itc/normalise.ts`: `normaliseGstin`, `isGstinShape`, `panOf`, `invoiceKey`, `invoiceKeyNoFy`, `parseIndianDate`, `toPaise`, `finYearOf`
- `src/itc/headers.ts`: the header synonym table (below)
- `src/itc/parse-2b-json.ts`: `parse2bJson(text: string): { gstin, period, invoices: ParseResult<TwoBInvoice> }`
- `src/itc/parse-2b-rows.ts`: `parse2bRows(rows: string[][])`, for the 2B Excel "B2B" sheet once SheetJS has turned it into rows
- `src/itc/parse-register-rows.ts`: `parseRegisterRows(rows: string[][], mapping?: ColumnMapping)`
- `test/fixtures/itc/` (spec below)
- `test/itc/normalise.test.ts`, `test/itc/parse-2b.test.ts`, `test/itc/parse-register.test.ts`

The parsers take `string[][]` rather than workbook objects, so tests need no Excel library. SheetJS is used only in PR 3.

### Input 1: GSTR-2B JSON (portal "Generate JSON file to download")

```jsonc
{
  "data": {                                  // some downloads omit "data" and put docdata at top level: accept both
    "gstin": "27AAAPZ0001Z1Z5",              // recipient
    "rtnprd": "112026",                      // MMYYYY
    "docdata": {
      "b2b": [{
        "ctin": "27AABCS1111A1Z3",           // supplier GSTIN (confirmed key)
        "trdnm": "SHREE STEEL TRADERS",
        "supprd": "112026", "supfildt": "11-12-2026",
        "inv": [{
          "inum": "SST/25-26/0114",          // confirmed key
          "dt": "03-11-2026",                // dd-mm-yyyy (confirmed key; format expected)
          "typ": "R", "val": 118000, "pos": "27", "rev": "N",
          "itcavl": "Y",                     // confirmed key; "N" => ITC_BLOCKED
          "rsn": "",
          "txval": 100000, "igst": 0, "cgst": 9000, "sgst": 9000, "cess": 0,
          "items": [{ "num": 1, "rt": 18, "txval": 100000, "igst": 0, "cgst": 9000, "sgst": 9000, "cess": 0 }]
        }]
      }],
      "cdnr": [], "b2ba": [], "cdnra": [], "isd": [], "impg": [], "impgsez": []
    }
  }
}
```

**Parser rules**

- Rupee amounts are JSON numbers with up to 2 decimals. Convert with `toPaise` = `Math.round(x * 100)`.
- If an invoice has no top-level `txval`/`igst`/`cgst`/`sgst`/`cess`, sum them from `items[]` (older item-level shape, per [gst-return-kit](https://github.com/Shadow7772/gst-return-kit)). Missing amount keys count as 0.
- Phase 1 matches **`b2b` only**. Count the other sections into `unsupportedSections` (e.g. `{ cdnr: 3, impg: 1 }`) and show those counts in the UI: "3 credit notes not checked yet".
- Skip an invoice and record the reason if `ctin` or `inum` is missing, or if `dt` doesn't parse.
- Invalid JSON, or no `docdata` at either level, throws `TwoBFormatError` with a message the user can read.

### Input 2: GSTR-2B Excel, sheet "B2B" (expected headers, two-row merged header)

The parser finds the header row by scanning the first 10 rows for a cell matching `/gstin of supplier/i`. It then joins that row with the next row cell by cell, because tax heads sit under a merged "Tax Amount" header.

| Canonical | Header contains (case-insensitive, after stripping `(₹)` and spaces) |
|---|---|
| supplierGstin | `gstin of supplier` |
| supplierName | `trade/legal name` |
| invoiceNo | `invoice number` |
| invoiceDate | `invoice date` |
| invoiceValue | `invoice value` |
| reverseCharge | `reverse charge` |
| taxable | `taxable value` |
| igst / cgst / sgst / cess | `integrated tax` / `central tax` / `state/ut tax` / `cess` |
| supplierPeriod | `gstr-1/iff/gstr-5 period` |
| supplierFiledOn | `filing date` |
| itcAvailable | `itc availability` (Yes/No) |
| reason | `reason` |

If any required header (GSTIN, number, date, taxable value, the three tax heads) is missing, throw `TwoBFormatError` listing which ones.

### Input 3: Purchase register (Tally, Busy, Zoho Books, or any CSV/Excel)

| Canonical | Required | Header synonyms (normalised: lowercase, `.`/`(₹)` removed, spaces collapsed) |
|---|---|---|
| supplierGstin | yes | `gstin/uin`, `gstin`, `party gstin`, `supplier gstin`, `vendor gstin`, `gst identification number (gstin)`, `gstin of supplier` |
| invoiceNo | yes | `supplier invoice no`, `supplier inv no`, `bill number`, `bill no`, `vendor invoice no`, `invoice no`, `invoice number`, `reference no` |
| invoiceDate | yes | `supplier invoice date`, `bill date`, `invoice date`, `reference date`, `date` |
| taxable | yes | `taxable value`, `taxable amount`, `assessable value` |
| igst / cgst / sgst | yes (may be 0) | **Sum every column** whose header contains `igst` / `cgst` / `sgst` or `utgst`. Tally users name their own tax ledgers (e.g. `Input CGST 9%`, `Input CGST 6%`) |
| cess | no | any header containing `cess` |
| supplierName | no | `particulars`, `party name`, `supplier name`, `vendor name` |
| supplierPhone | no | `mobile`, `phone`, `whatsapp` |

**Rules**

- **Never map Tally `Voucher No.` to `invoiceNo`.** It is the buyer's own number. If the only number column is `voucher no`, return `needsMapping` so the UI asks the user.
- **Unresolved required fields:** the parser returns `{ needsMapping: true, headers, guesses }` and the UI shows dropdowns (PR 3). The parser takes an explicit `ColumnMapping` on the second pass.
- **Skipping rows:**
  - Skip blank rows and total rows. A total row is one where the first cell matches `/^(grand )?total/i`, or where both GSTIN and invoice number are empty.
  - Skip rows with an empty GSTIN, which means an unregistered supplier. Record the reason `no GSTIN (unregistered supplier, no ITC)`.
- **Dates:** accept `dd-mm-yyyy`, `dd/mm/yyyy`, `d-MMM-yy` (Tally style, e.g. `3-Nov-26`), ISO `yyyy-mm-dd`, and Excel serial numbers.
- **Amounts:**
  - Strip `,`, `₹` and spaces.
  - `(1,234.50)` and `-1234.50` both mean negative.
  - Tally may print `Cr`/`Dr` suffixes. Remove them and take the absolute value, because purchase rows count as positive.
- **Unverified headers:** the Tally, Busy and Zoho header names above are **expected, not verified**. Builder must save one real export from each tool as an anonymised fixture before marking that tool "supported" on the page. Until then, the page says "Tally export supported; other tools: map your columns".

### Normalisation (`normalise.ts`)

- **`normaliseGstin(s)`:** uppercase, then remove whitespace.
- **`isGstinShape(s)`:** `/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/`. Phase 1 does not verify the checksum; a bad shape produces a warning, not a rejection.
- **`panOf(gstin)`:** characters 3–12.
- **`invoiceKey(s)`:**
  1. Uppercase and trim.
  2. Remove every character in `[\s/\\\-_.#:]`.
  3. Strip leading zeros from **each digit run**: `INV/0042` → `INV42`, `SST/25-26/0114` → `SST2526114`.
- **`invoiceKeyNoFy(s)`:** first remove financial-year tokens matching `/(FY)?\s?20?\d{2}\s?[-/]?\s?20?\d{2}/i`, but only where the two years are consecutive, e.g. `25-26`, `2025-26`, `2526`. Then apply `invoiceKey`. So `SST/25-26/0114` → `SST114`, and `0114` → `114`.
- **`finYearOf(isoDate)`:** the Indian FY runs April to March, so `2026-11-03` → `"2026-27"`.
- **Identity:** an invoice's identity is `supplierGstin | finYear | invoiceKey`. The FY stops number reuse across years from colliding (same approach as itc-rescue PR #27).

### Fixture spec (anonymised, `test/fixtures/itc/`)

**Parties:**
- Recipient `27AAAPZ0001Z1Z5`.
- Suppliers:
  - A `27AABCS1111A1Z3` (Shree Steel)
  - B `27AABCB2222B1Z1` (Bharat Packaging)
  - C `24AABCC3333C1Z9` (Gujarat Chemicals)
  - C2 `27AABCC3333C1Z7` (same PAN as C, Maharashtra GSTIN)
  - D `27AABCD4444D1Z5` (Deccan Logistics)

All names are fictional. The GSTINs have the right shape and made-up check digits.

**Files:**
- `2b-112026.json`: period `112026`.
- `2b-112026-b2b.csv`: the same data in the 2B Excel B2B layout, including both header rows. Tests feed it as `string[][]`.
- `register-112026-tally.csv`: Tally-style headers with two CGST ledger columns (`Input CGST 9%`, `Input CGST 6%`), a `Voucher No.` column, `Supplier Invoice No.`, `3-Nov-26` dates, `Cr` suffixes and a Grand Total row.
- `register-112026-generic.csv`: the same rows with Zoho-style headers (`Bill Number`, `Bill Date`, `Vendor GSTIN`).
- `2b-122026.json`: the next month. It includes case 6's invoice (filed late) and still omits case 7.

| Case | Register row | 2B row | Expected |
|---|---|---|---|
| 1 | A `SST/25-26/0114`, 03-11-2026, taxable 1,00,000, CGST 9,000, SGST 9,000 | identical | `IN_2B`, reason `exact` |
| 2 | A `INV/0042` | A `INV-42`, same amounts | `IN_2B`, reason `invoice no. normalised` |
| 3 | B `25-26/0207` | B `207`, same date and amounts | `IN_2B`, reason `FY prefix ignored` |
| 4 | B `BP-0311`, CGST 4,500, SGST 4,500 | B `BP-0311`, CGST 4,000, SGST 4,000 | `AMOUNT_MISMATCH`, difference ₹1,000 ITC |
| 5 | D `DL/889`, CGST 1,800.60 | D `DL889`, CGST 1,800.00 | `IN_2B` (₹0.60 is within ₹1 tolerance) |
| 6 | A `SST/25-26/0131` ITC ₹7,200 | absent | `MISSING`. Fixed in `2b-122026.json` → `FIXED` |
| 7 | B `BP-0320` ITC ₹3,600 | absent in both months | `MISSING` → (nudged) `NUDGED` |
| 8 | C2 `GC/7781` (Maharashtra GSTIN) | C `GC/7781` (Gujarat GSTIN), same amounts | `PROBABLE`, reason `same PAN, different GSTIN` |
| 9 | D `DL/901` | D `DL/901` with `itcavl: "N"`, `rsn: "P"` | `ITC_BLOCKED` |
| 10 | none | A `SST/25-26/0150` | listed in `extraIn2b` (not in your books) |
| 11 | D `DL/905`, dated 03-11-2026 | D `DL/0950`, dated 05-11-2026, same amounts | `PROBABLE`, reason `number differs, same supplier/date±3/amounts` |
| 12 | Grand Total row; a row with no GSTIN | none | skipped with reasons |
| 13 | none | one `cdnr` note | `unsupportedSections.cdnr = 1` |

### Acceptance tests (`bun test test/itc`)

- `parse2bJson` reads `2b-112026.json`: 9 b2b invoices, period `112026`, `cdnr` counted as 1.
- `parse2bJson` accepts the top-level-`docdata` variant built from the same file.
- `parse2bJson` sums `items[]` when invoice-level amounts are missing.
- `parse2bJson` throws `TwoBFormatError` on `{}` and on non-JSON text.
- `parse2bRows` on the CSV gives the same canonical invoices as the JSON (deep-equal after sort).
- `parseRegisterRows` on the Tally fixture:
  - sums both CGST columns;
  - ignores `Voucher No.`;
  - parses `3-Nov-26`;
  - strips `Cr`;
  - skips the total row and the no-GSTIN row, with reasons.
- `parseRegisterRows` on the generic fixture gives rows equal to the Tally result.
- A register with only `Voucher No.` returns `needsMapping: true`.
- Normalisation table:
  - `invoiceKey("INV/0042") === invoiceKey("INV-42")`
  - `invoiceKeyNoFy("SST/25-26/0114") === invoiceKeyNoFy("114")`
  - `toPaise(1800.6) === 180060`
  - `finYearOf("2027-03-31") === "2026-27"`

### Done check

- `bun test test/itc`, `bun run lint` and `bun run typecheck` pass.
- `git diff --stat main` touches only new paths.

---

## PR 2 · Matcher and ledger statuses: `feat/itc-matcher-ledger`

### Files

- `src/itc/match.ts`: `match(register, twoB, opts?) → MatchReport`
- `src/itc/ledger.ts`: `carryForward(prev: LedgerEntry[], report: MatchReport, period) → LedgerEntry[]`, plus `markNudged(entries, ids, at)`
- `src/itc/deadline.ts`: `itcDeadline(finYear) → ISO date`, `isAtRisk(entry, today, windowDays = 60)`
- `src/itc/summary.ts`: `stuckBySupplier(entries) → { supplierGstin, supplierName, invoices, itcStuck: Paise }[]`, sorted by `itcStuck` descending
- Tests: `test/itc/match.test.ts`, `test/itc/ledger.test.ts`, `test/itc/summary.test.ts`

### Matching rules (deterministic, in this order; each 2B row used at most once)

Definitions:
- `itc = igst + cgst + sgst + cess`.
- **Tolerance** is 100 paise per tax head and on taxable value, configurable through `opts.tolerancePaise`.

| Tier | Rule | Result |
|---|---|---|
| T1 | same GSTIN + same FY + same `invoiceKey` | Within tolerance → `IN_2B` (`exact` or `invoice no. normalised`). Otherwise → `AMOUNT_MISMATCH` |
| T2 | same GSTIN + same `invoiceKeyNoFy` + date within ±3 days | Same tolerance logic, reason `FY prefix ignored` |
| T3 | same PAN, different GSTIN + same `invoiceKeyNoFy` + amounts within tolerance | `PROBABLE` (`same PAN, different GSTIN`) |
| T4 | same GSTIN + date within ±3 days + every tax head within tolerance + **exactly one** unused candidate | `PROBABLE` (`number differs...`) |
| none | no 2B row found | `MISSING` |

After the tiers:
- A matched 2B row with `itcAvailable === false` overrides the result to `ITC_BLOCKED`, and the 2B `reason` is kept.
- 2B rows left unused go to `extraIn2b[]`.
- A date difference of 1–3 days on T1 adds `date differs by n days` to the reason; it doesn't change the status.
- Every result carries `reason: string`, which the UI shows on the row.

### Ledger status transitions (`carryForward`)

| Previous status | Status in this period's match | New status |
|---|---|---|
| none (new invoice) | any | as matched |
| `MISSING`, `NUDGED`, `AMOUNT_MISMATCH`, `AT_RISK` | `IN_2B` | **`FIXED`** (records `fixedInPeriod`) |
| `NUDGED` | `MISSING` | stays `NUDGED` (keeps `nudgedAt`) |
| `FIXED` / `IN_2B` | not in register any more | unchanged (history is never deleted) |
| `MISSING` / `NUDGED` | `MISSING` and `isAtRisk` | **`AT_RISK`** |

How carry-forward works:
- Entries from earlier periods still `MISSING`/`NUDGED` are re-checked against the new 2B even if the user's new register no longer lists them. The carry-forward is the product.
- `itcDeadline("2026-27")` returns `"2027-11-30"` (Section 16(4) as expected; confirm in the CA review). `AT_RISK` applies when today is within 60 days of the deadline.

### ₹ stuck definition

`itcStuck` = the sum of `itc` over `MISSING` + `NUDGED` + `AT_RISK`, plus `max(0, registerItc − twoBItc)` for `AMOUNT_MISMATCH`.

`ITC_BLOCKED`, `PROBABLE` and `extraIn2b` are shown separately and are **not** in the headline figure.

### Acceptance tests

- With the fixtures, each of cases 1–11 produces exactly the expected status and reason. This is one table-driven test.
- `stuckBySupplier`:
  - Supplier A = ₹7,200 (case 6).
  - Supplier B = ₹3,600 (case 7) + ₹1,000 (case 4) = ₹4,600.
  - Total = ₹11,800, in paise.
  - Sorted A, then B.
- **Month 2:** `carryForward(month1, match(register-122026 = [], 2b-122026), "122026")`:
  - case 6 → `FIXED` with `fixedInPeriod: "122026"`;
  - case 7 (marked nudged) → `NUDGED`.
- **At risk:** an entry for FY 2025-26 still `MISSING` on 2026-10-15 → `AT_RISK`.
- **Determinism:** shuffling the input order gives identical output.
- **One-to-one:** two register rows can't claim the same 2B row.
- **Performance:** 5,000 register rows against 5,000 2B rows finish in under 1 s (`bun test` timing assertion). The matcher indexes by GSTIN and must not compare every row against every row.

### Done check

- PR 1 checks still pass.
- The case table is green.
- `src/itc/match.ts` has zero imports outside `src/itc/`.

---

## PR 3 · Checker page (PWA): `feat/itc-checker-pwa`

### Files

- `web/itc/index.html`, `web/itc/main.ts`, `web/itc/styles.css`
- `web/itc/manifest.webmanifest`, `web/itc/sw.js` (caches the app shell only, never user files)
- `src/itc/nudge.ts`: `nudgeMessage(supplier, invoices, recipientName, link) → string`, `waLink(text, phone?) → string`
- `src/itc/routes.ts`: Hono router serving `dist/itc` static files at `/itc`
- In `src/app.ts`, the one allowed line: `app.route("/itc", itcRoutes)`
- `package.json` script: `"build:itc": "bun build web/itc/main.ts --target browser --outdir dist/itc && cp web/itc/*.html web/itc/*.css web/itc/*.webmanifest web/itc/sw.js dist/itc/"`
- Excel reading: **SheetJS**, installed from the official SheetJS CDN tarball (`https://cdn.sheetjs.com/`) at a pinned version. The npm-registry `xlsx` package is outdated (builder: confirm on install). Load it only when the user drops a `.xlsx` file; JSON and CSV need no library.
- Tests: `test/itc/nudge.test.ts`

### Screen flow (one page, works on phone and laptop)

1. **Drop zone:** "Drop your GSTR-2B (JSON or Excel) and your purchase register (Tally export)". Include a link: "Try with sample files". Below it: "Your files stay on this device."
2. If the register `needsMapping`, show column dropdowns. Remember the mapping in `localStorage`, keyed by a hash of the header list.
3. **Result:**
   - Big figure: **"₹11,800 GST credit stuck across 2 suppliers"** (computed).
   - Second line: "1 invoice blocked by GSTN · 2 probable matches to confirm · 1 invoice in 2B not in your books · 1 credit note not checked yet".
4. **Supplier list,** sorted by ₹. Each row is expandable to its invoices, with status and reason, and has a **"Nudge on WhatsApp"** button.
5. **Download Excel of results:** this is the commodity feature, so it is free.
6. **Keep my ledger:**
   - free users: email/WhatsApp reminder capture (PR 4);
   - "Save history and track fixes, ₹1,499/yr" (PR 5).

### Nudge message (`nudge.ts`)

```
Namaste {supplierName}, {n} of our purchase invoices from you are not in our GSTR-2B for {Mon YYYY}
(₹{itc} GST credit). Please add them in GSTR-1A or your next GSTR-1:
{invoiceNo} dt {dd-mm-yyyy} ₹{taxable}
...(max 10 lines, then "+{k} more")
Details: {supplierPageLink}
- {recipientName}
```

**`waLink`:**
- With a phone: `https://wa.me/91{10digits}?text={encodeURIComponent(text)}`.
- Without one: `https://wa.me/?text=...`, and the user picks the contact.
- Strip `+91`, spaces and leading `0` from register phones. Reject anything that isn't 10 digits after stripping (fall back to the no-phone link).

Tapping the button marks those invoices `NUDGED` in local state (`markNudged`).

### Acceptance tests

- **Message content:** `nudgeMessage` for supplier B lists exactly `BP-0320` and `BP-0311` with the correct ₹ values, ends with the link, and caps at 10 invoice lines plus `+k more`.
- **`waLink`:**
  - `"+91 98200 00000"` → `https://wa.me/919820000000?text=...`;
  - `"12345"` → the no-phone form;
  - text round-trips through `decodeURIComponent`.
- **Build:** `bun run build:itc` produces `dist/itc/index.html` and `main.js`, and the bundle has no import of `src/db` or `node:` (grep check in the test).
- **Manual done-check script** (record a screen capture in the PR):
  1. Fresh browser, sample files: result visible in under 60 s.
  2. Own Tally export on an Android phone: first nudge sent in under **5 minutes** from opening the page.
  3. DevTools Network tab: no request carries file contents.

### Done check

- Tests pass.
- The page is deployed at a public URL.
- The manual script has passed on one phone and one laptop.

---

## PR 4 · Supplier page and capture: `feat/itc-supplier-page`

### Design: zero server storage for supplier pages

- The supplier page link puts the invoice list **in the URL fragment**: `https://<host>/itc/s#<payload>`.
- `payload` = base64url of `deflate-raw` (native `CompressionStream`) applied to `{ v:1, from: recipientName, to: supplierName, gstin: supplierGstin, period, inv: [[invoiceNo, isoDate, taxablePaise, itcPaise], ...] }`.
- Browsers never send fragments to the server, so our server and logs never see the data.
- **Cap: 25 invoices per link.** Larger lists split into several links.

### Files

- `web/itc/s.html` and `web/itc/supplier.ts`: decode the fragment and render three things:
  - the invoice table;
  - fix steps: "add the missing invoices in GSTR-1A for that period, or in the amendment table of your next GSTR-1/IFF" ([ClearTax on GSTR-1A](https://cleartax.in/s/rejected-invoice-in-ims-gst));
  - a CTA: **"Check whether YOUR suppliers owe you credit, free"** → `/itc?src=supplier`.
- `src/itc/payload.ts`: `encodePayload` and `decodePayload` (pure, and run in Bun too, since Bun has `CompressionStream`).
- `db/migrations/004_itc_ledger.sql`, part 1:

  ```sql
  create table if not exists itc_reminder_signups (
    id uuid primary key default gen_random_uuid(),
    email text, whatsapp text,
    consent_at timestamptz not null,
    source text not null check (source in ('checker','supplier_page')),
    created_at timestamptz not null default now(),
    check (email is not null or whatsapp is not null)
  );
  ```

- `src/itc/routes.ts`: `POST /itc/reminders`.
  - zod body `{ email?: string().email(), whatsapp?: string().regex(/^[6-9]\d{9}$/), consent: literal(true), source }`.
  - Rate-limit with the existing `src/rate-limit.ts` if its API fits; otherwise 10 per IP per hour in memory.
  - Returns 201.
- **Anti-phishing text** on the supplier page, fixed and not editable: "This list was prepared by your customer from their GST records. Zoolibots never asks for payments or passwords." The page has no outbound links other than `/itc`. Render invoice fields as text, never as HTML.

### Acceptance tests

- `decodePayload(encodePayload(x))` deep-equals `x` for 1, 10 and 25 invoices.
- **Length:** the encoded 25-invoice payload is under 2,000 characters.
- **Tampering:**
  - A tampered or truncated payload makes `decodePayload` throw `PayloadError`.
  - The page shows "This link is incomplete", not a crash.
- **XSS:** an invoice number of `<img src=x onerror=alert(1)>` renders as literal text (DOM test with happy-dom, or a string-escaping unit test).
- **`POST /itc/reminders`:**
  - valid email → 201, row stored;
  - missing consent → 400;
  - neither email nor WhatsApp → 400;
  - 11th request in an hour from one IP → 429.

### Done check

- Opening a nudge link on a second phone shows only that supplier's invoices.
- Server access logs for that request contain no payload.
- One sign-up row lands in Postgres.

---

## PR 5 · Paid ledger and checkout: `feat/itc-paid-ledger`

### Files

- `db/migrations/004_itc_ledger.sql`, part 2. Add to the same file if PR 4 isn't merged yet; otherwise create `005_itc_ledger_paid.sql`.

  ```sql
  create table if not exists itc_ledgers (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references users(id),
    gstin text not null,
    paid_until date not null,
    created_at timestamptz not null default now(),
    unique (user_id, gstin)
  );
  create table if not exists itc_periods (
    ledger_id uuid not null references itc_ledgers(id),
    period text not null,                     -- MMYYYY
    uploaded_at timestamptz not null default now(),
    primary key (ledger_id, period)
  );
  create table if not exists itc_entries (
    ledger_id uuid not null references itc_ledgers(id),
    supplier_gstin text not null, fin_year text not null, invoice_key text not null,
    invoice_no text not null, invoice_date date not null, supplier_name text,
    taxable_paise bigint not null, itc_paise bigint not null,
    status text not null, reason text not null,
    first_period text not null, fixed_in_period text, nudged_at timestamptz,
    updated_at timestamptz not null default now(),
    primary key (ledger_id, supplier_gstin, fin_year, invoice_key)
  );
  create table if not exists itc_orders (
    razorpay_order_id text primary key,
    user_id uuid not null references users(id),
    gstin text not null, amount_paise integer not null,
    status text not null default 'created',  -- created | paid
    razorpay_payment_id text unique,
    created_at timestamptz not null default now()
  );
  ```

- `src/itc/razorpay.ts`:
  - `createOrder(amountPaise, receipt)` calls `POST https://api.razorpay.com/v1/orders` with Basic auth `RAZORPAY_KEY_ID:RAZORPAY_KEY_SECRET` and body `{ amount, currency: "INR", receipt }`.
  - `verifyPaymentSignature(orderId, paymentId, signature)` checks HMAC-SHA256(`${orderId}|${paymentId}`, key secret) with `timingSafeEqual`.
  - `verifyWebhook(rawBody, header)` checks HMAC-SHA256(rawBody, `RAZORPAY_WEBHOOK_SECRET`).
  - Builder: confirm these against current Razorpay docs while implementing.
- `src/itc/store.ts`: `saveRun(ledgerId, period, entries)` runs in one transaction. It loads the previous entries, runs `carryForward`, upserts, and debits 1 credit with `debit(userId, 1, "itc_period", ledgerId, note, \`itc:${ledgerId}:${period}\`)`. Re-uploading the same period is therefore free (idempotent).
- **Routes** in `src/itc/routes.ts`:

  | Route | Auth | Behaviour |
  |---|---|---|
  | `POST /itc/checkout` | none | body `{ email, gstin }` → `createUser` + `itc_orders` row + Razorpay order → returns `{ orderId, keyId, amount }` |
  | `POST /itc/checkout/verify` | none | verify signature → mark the order paid **once** (`update ... where status='created'`) → `purchase(userId, 12)` → create `itc_ledgers` with `paid_until = today + 1 year` → `issueApiKey` → return `{ accountLink: "/itc/app#k=<key>" }`, shown once with "bookmark this" |
  | `POST /itc/webhooks/razorpay` | signature | `payment.captured` does the same paid transition, idempotently, in case the browser closed before verify |
  | `POST /itc/ledger/:gstin/periods` | `Authorization: Bearer <key>` (existing `resolveApiKey`) | body = parsed canonical rows (register + 2B) for one period, zod-validated, max 20,000 rows → `saveRun` → returns the new summary, including `fixedThisPeriod` |
  | `GET /itc/ledger/:gstin` | Bearer | entries plus a summary per period |

- `web/itc/app.html` and `app.ts`: the paid view. It reads the key from the fragment and keeps it in `localStorage`. It shows a month-2 banner, **"9 of 14 nudged invoices came back (₹78,000)"** (computed), alongside the same supplier list.
- `web/itc/privacy.html` and `terms.html`: from [10 Regulation](10-regulation.md):
  - data kept: parsed rows only, for paid users;
  - storage region;
  - delete on request at an email address;
  - "check before filing; your GSTR-2B is the final word".
- Env: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`. Add them where `src/env.ts` reads env vars, and never log them.
- **Price constant:** `ITC_LEDGER_PRICE_PAISE = 149900`. It is an estimate, so keep it as a single constant in `src/itc/pricing.ts`.

### Acceptance tests (DB tests follow the `test/ledger.test.ts` pattern: real Postgres, clean up created users)

- **Signatures:**
  - `verifyPaymentSignature` accepts a signature computed in the test with a test secret, and rejects one flipped character.
  - `verifyWebhook` accepts a valid body and rejects a modified body.
- **Payment idempotency:** calling verify twice with the same payment creates one ledger, one `purchase` of 12 credits, and `itc_orders.status = 'paid'` once.
- **Webhook ordering:** the webhook arriving before verify gives the same single outcome.
- **`saveRun` month 1** (fixtures): 10 entries stored, balance 12 → 11.
- **`saveRun` month 2** (`2b-122026.json`): case 6 → `FIXED` with `fixed_in_period = '122026'`; balance 11 → 10.
- **`saveRun` same period again:** no second debit, entries unchanged.
- **Auth:**
  - `POST /itc/ledger/:gstin/periods` without a key → 401;
  - with another user's key → 404;
  - more than 20,000 rows → 413.
- **No money in our accounts:** a grep test asserts that no code path stores card or UPI details. Only Razorpay ids are stored.

### Done check

- One **Razorpay test-mode** payment runs end to end on the deployed URL, which yields an account link.
- Uploading the month-1 fixtures, then the month-2 fixtures, shows "1 invoice came back (₹7,200)".
- All tests, lint and typecheck pass.

---

## Phase 1 done predicate

Phase 1 is done when all of these hold:

- PRs 1–5 are merged.
- The checker is live at a public URL.
- At least 100 free checks are completed. Count them with a privacy-safe counter: `POST /itc/events {type:"check_completed"}` with no file data. This can be added in PR 3 or PR 4.
- At least 1 **live** self-serve payment has come in, with no human contact.
- No stub file appears in any diff.

The thresholds are estimates from [09](09-lotus.md). The kill rule over two 2B cycles is in [04](04-bets.md) §5.
