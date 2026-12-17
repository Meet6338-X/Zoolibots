import { normaliseHeader, TWO_B_HEADERS, TWO_B_REQUIRED } from "./headers.ts";
import type { TwoBField } from "./headers.ts";
import { invoiceKey, normaliseGstin, parseAmount, parseIndianDate, parsePeriod } from "./normalise.ts";
import { TwoBFormatError } from "./types.ts";
import type { ParseResult, TwoBInvoice } from "./types.ts";

const HEADER_SCAN_ROWS = 10;
const AMOUNT_FIELDS = ["taxable", "igst", "cgst", "sgst", "cess", "invoiceValue"] as const;

const yes = (value: string) => /^y(es)?$/i.test(value.trim());

/**
 * Parse the B2B sheet of the GSTR-2B Excel download, already turned into rows. The header spans two rows because the
 * tax heads sit under a merged "Tax Amount" cell, so the two rows are joined cell by cell before matching.
 */
export function parse2bRows(rows: ReadonlyArray<ReadonlyArray<string>>): ParseResult<TwoBInvoice> {
  const headerIndex = rows
    .slice(0, HEADER_SCAN_ROWS)
    .findIndex((row) => row.some((cell) => /gstin of supplier/i.test(cell)));
  if (headerIndex === -1) {
    throw new TwoBFormatError('No "GSTIN of supplier" header in the first 10 rows. Is this the B2B sheet of your GSTR-2B Excel?');
  }
  const top = rows[headerIndex] ?? [];
  const bottom = rows[headerIndex + 1] ?? [];
  const width = Math.max(top.length, bottom.length);
  const headers = Array.from({ length: width }, (_, index) => normaliseHeader(`${top[index] ?? ""} ${bottom[index] ?? ""}`));

  const columns = new Map<TwoBField, number>();
  // SAFETY: TWO_B_HEADERS is a const object literal, so its entries are exactly [TwoBField, string] pairs.
  for (const [field, text] of Object.entries(TWO_B_HEADERS) as Array<[TwoBField, string]>) {
    const index = headers.findIndex((header) => header.includes(text));
    if (index !== -1) {
      columns.set(field, index);
    }
  }
  const missing = TWO_B_REQUIRED.filter((field) => !columns.has(field));
  if (missing.length > 0) {
    throw new TwoBFormatError(`The B2B sheet is missing these columns: ${missing.map((field) => TWO_B_HEADERS[field]).join(", ")}.`);
  }

  const result: ParseResult<TwoBInvoice> = { rows: [], skipped: [], warnings: [], unsupportedSections: {} };
  rows.slice(headerIndex + 2).forEach((row, offset) => {
    const rowNumber = headerIndex + 3 + offset;
    const cell = (field: TwoBField) => {
      const index = columns.get(field);
      return index === undefined ? "" : (row[index] ?? "").trim();
    };
    if (row.every((value) => value.trim() === "")) {
      return;
    }
    const skip = (reason: string) => result.skipped.push({ row: rowNumber, reason });
    const gstin = normaliseGstin(cell("supplierGstin"));
    const invoiceNo = cell("invoiceNo");
    const invoiceDate = parseIndianDate(cell("invoiceDate"));
    if (!gstin) {
      skip("no supplier GSTIN");
      return;
    }
    if (!invoiceNo) {
      skip("no invoice number");
      return;
    }
    if (!invoiceDate) {
      skip(`invoice date "${cell("invoiceDate")}" is not a date`);
      return;
    }
    const amounts = Object.fromEntries(AMOUNT_FIELDS.map((field) => [field, parseAmount(cell(field))]));
    const bad = AMOUNT_FIELDS.find((field) => amounts[field] === null);
    if (bad) {
      skip(`${TWO_B_HEADERS[bad]} "${cell(bad)}" is not an amount`);
      return;
    }
    const filedOn = cell("supplierFiledOn");
    const reason = cell("reason");
    result.rows.push({
      supplierGstin: gstin,
      supplierName: cell("supplierName"),
      invoiceNo,
      invoiceKey: invoiceKey(invoiceNo),
      invoiceDate,
      invoiceValue: amounts.invoiceValue ?? 0,
      itcAvailable: columns.has("itcAvailable") ? yes(cell("itcAvailable")) : true,
      reverseCharge: yes(cell("reverseCharge")),
      supplierPeriod: parsePeriod(cell("supplierPeriod")),
      supplierFiledOn: filedOn ? parseIndianDate(filedOn) : null,
      reason: reason || null,
      taxable: amounts.taxable ?? 0,
      igst: amounts.igst ?? 0,
      cgst: amounts.cgst ?? 0,
      sgst: amounts.sgst ?? 0,
      cess: amounts.cess ?? 0,
    });
  });
  return result;
}
