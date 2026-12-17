/**
 * Header names for GSTR-2B Excel and purchase-register exports. GSTN publishes no schema for either, so every name
 * here is expected, not verified against a real export (see docs/brain/10-phase1-plan.md, "Source confidence").
 */

/** Lowercase, drop "(₹)", "₹" and dots, collapse whitespace. */
export function normaliseHeader(value: string): string {
  return value
    .toLowerCase()
    .replace(/\(₹\)|₹|\./g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** GSTR-2B Excel B2B sheet: a column matches when its joined two-row header contains the text. */
export const TWO_B_HEADERS = {
  supplierGstin: "gstin of supplier",
  supplierName: "trade/legal name",
  invoiceNo: "invoice number",
  invoiceDate: "invoice date",
  invoiceValue: "invoice value",
  reverseCharge: "reverse charge",
  taxable: "taxable value",
  igst: "integrated tax",
  cgst: "central tax",
  sgst: "state/ut tax",
  cess: "cess",
  supplierPeriod: "gstr-1/iff/gstr-5 period",
  supplierFiledOn: "filing date",
  itcAvailable: "itc availability",
  reason: "reason",
} as const;

export type TwoBField = keyof typeof TWO_B_HEADERS;

export const TWO_B_REQUIRED: ReadonlyArray<TwoBField> = ["supplierGstin", "invoiceNo", "invoiceDate", "taxable", "igst", "cgst", "sgst"];

/** Purchase register: a column matches a field when its normalised header equals one synonym. Earlier synonyms win. */
export const REGISTER_SYNONYMS = {
  supplierGstin: [
    "gstin/uin",
    "gstin",
    "party gstin",
    "supplier gstin",
    "vendor gstin",
    "gst identification number (gstin)",
    "gstin of supplier",
  ],
  invoiceNo: [
    "supplier invoice no",
    "supplier inv no",
    "bill number",
    "bill no",
    "vendor invoice no",
    "invoice no",
    "invoice number",
    "reference no",
  ],
  invoiceDate: ["supplier invoice date", "bill date", "invoice date", "reference date", "date"],
  taxable: ["taxable value", "taxable amount", "assessable value"],
  supplierName: ["particulars", "party name", "supplier name", "vendor name"],
  supplierPhone: ["mobile", "phone", "whatsapp"],
} as const;

export type RegisterSingleField = keyof typeof REGISTER_SYNONYMS;

/** Tax heads are summed over every column whose header contains one of these words (Tally users name their own ledgers). */
export const REGISTER_TAX_WORDS = {
  igst: ["igst"],
  cgst: ["cgst"],
  sgst: ["sgst", "utgst"],
  cess: ["cess"],
} as const;

export type RegisterTaxField = keyof typeof REGISTER_TAX_WORDS;
