import { normaliseHeader, REGISTER_SYNONYMS, REGISTER_TAX_WORDS } from "./headers.ts";
import type { RegisterSingleField, RegisterTaxField } from "./headers.ts";
import { invoiceKey, isGstinShape, normaliseGstin, parseAmount, parseIndianDate } from "./normalise.ts";
import type { ParseResult, RegisterInvoice } from "./types.ts";

const HEADER_SCAN_ROWS = 10;
const TAX_FIELDS: ReadonlyArray<RegisterTaxField> = ["igst", "cgst", "sgst", "cess"];

export type RequiredRegisterField = "supplierGstin" | "invoiceNo" | "invoiceDate" | "taxable" | "tax";

/** Column indexes (0-based) chosen by the parser or by the user in the mapping screen. */
export interface ColumnMapping {
  headerRow: number;
  supplierGstin: number;
  invoiceNo: number;
  invoiceDate: number;
  taxable: number;
  igst: number[];
  cgst: number[];
  sgst: number[];
  cess: number[];
  supplierName: number | null;
  supplierPhone: number | null;
}

export type MappingGuess = Omit<ColumnMapping, "supplierGstin" | "invoiceNo" | "invoiceDate" | "taxable"> &
  Partial<Pick<ColumnMapping, "supplierGstin" | "invoiceNo" | "invoiceDate" | "taxable">>;

export type RegisterParse =
  | { needsMapping: false; mapping: ColumnMapping; result: ParseResult<RegisterInvoice> }
  | { needsMapping: true; headers: string[]; guesses: MappingGuess; missing: RequiredRegisterField[] };

function findHeaderRow(rows: ReadonlyArray<ReadonlyArray<string>>): number {
  const gstinNames = new Set<string>(REGISTER_SYNONYMS.supplierGstin);
  const index = rows
    .slice(0, HEADER_SCAN_ROWS)
    .findIndex((row) => row.some((cell) => gstinNames.has(normaliseHeader(cell))));
  return Math.max(index, 0);
}

function findColumn(headers: ReadonlyArray<string>, field: RegisterSingleField): number | undefined {
  for (const synonym of REGISTER_SYNONYMS[field]) {
    const index = headers.indexOf(synonym);
    if (index !== -1) {
      return index;
    }
  }
  return undefined;
}

/** Guess the mapping from header names. No synonym covers Tally's "Voucher No.", which is the buyer's own number. */
export function guessMapping(rows: ReadonlyArray<ReadonlyArray<string>>): MappingGuess {
  const headerRow = findHeaderRow(rows);
  const headers = (rows[headerRow] ?? []).map(normaliseHeader);
  const taxColumns = (field: RegisterTaxField) =>
    headers.flatMap((header, index) => (REGISTER_TAX_WORDS[field].some((word) => header.includes(word)) ? [index] : []));
  return {
    headerRow,
    supplierGstin: findColumn(headers, "supplierGstin"),
    invoiceNo: findColumn(headers, "invoiceNo"),
    invoiceDate: findColumn(headers, "invoiceDate"),
    taxable: findColumn(headers, "taxable"),
    igst: taxColumns("igst"),
    cgst: taxColumns("cgst"),
    sgst: taxColumns("sgst"),
    cess: taxColumns("cess"),
    supplierName: findColumn(headers, "supplierName") ?? null,
    supplierPhone: findColumn(headers, "supplierPhone") ?? null,
  };
}

function completeMapping(guess: MappingGuess): { mapping: ColumnMapping } | { missing: RequiredRegisterField[] } {
  const { supplierGstin, invoiceNo, invoiceDate, taxable } = guess;
  const missing: Array<RequiredRegisterField> = [];
  if (supplierGstin === undefined) {
    missing.push("supplierGstin");
  }
  if (invoiceNo === undefined) {
    missing.push("invoiceNo");
  }
  if (invoiceDate === undefined) {
    missing.push("invoiceDate");
  }
  if (taxable === undefined) {
    missing.push("taxable");
  }
  if (TAX_FIELDS.every((field) => guess[field].length === 0)) {
    missing.push("tax");
  }
  if (supplierGstin === undefined || invoiceNo === undefined || invoiceDate === undefined || taxable === undefined || missing.length > 0) {
    return { missing };
  }
  return { mapping: { ...guess, supplierGstin, invoiceNo, invoiceDate, taxable } };
}

function isTotalRow(row: ReadonlyArray<string>): boolean {
  return /^(grand )?total/i.test((row[0] ?? "").trim());
}

/**
 * Parse a purchase register (Tally, Busy, Zoho Books or any CSV/Excel) that has been turned into rows.
 * Without a mapping it guesses columns from the headers; when a required column is unresolved it returns
 * needsMapping so the page can ask the user, who then calls again with an explicit mapping.
 */
export function parseRegisterRows(rows: ReadonlyArray<ReadonlyArray<string>>, mapping?: ColumnMapping): RegisterParse {
  let chosen = mapping;
  if (!chosen) {
    const guess = guessMapping(rows);
    const completed = completeMapping(guess);
    if ("missing" in completed) {
      return { needsMapping: true, headers: [...(rows[guess.headerRow] ?? [])], guesses: guess, missing: completed.missing };
    }
    chosen = completed.mapping;
  }

  const columns = chosen;
  const result: ParseResult<RegisterInvoice> = { rows: [], skipped: [], warnings: [], unsupportedSections: {} };
  rows.slice(columns.headerRow + 1).forEach((row, offset) => {
    const sourceRow = columns.headerRow + 2 + offset;
    const at = (index: number | null) => (index === null ? "" : (row[index] ?? "").trim());
    const skip = (reason: string) => result.skipped.push({ row: sourceRow, reason });
    if (row.every((value) => value.trim() === "")) {
      return;
    }
    const gstin = normaliseGstin(at(columns.supplierGstin));
    const invoiceNo = at(columns.invoiceNo);
    if (isTotalRow(row) || (!gstin && !invoiceNo)) {
      skip("total or summary row");
      return;
    }
    if (!gstin) {
      skip("no GSTIN (unregistered supplier, no ITC)");
      return;
    }
    if (!invoiceNo) {
      skip("no supplier invoice number");
      return;
    }
    const invoiceDate = parseIndianDate(at(columns.invoiceDate));
    if (!invoiceDate) {
      skip(`invoice date "${at(columns.invoiceDate)}" is not a date`);
      return;
    }
    const taxable = parseAmount(at(columns.taxable));
    const heads = TAX_FIELDS.map((field) => columns[field].map((index) => parseAmount(at(index))));
    if (taxable === null || heads.some((values) => values.includes(null))) {
      skip("an amount is not a number");
      return;
    }
    const [igst, cgst, sgst, cess] = heads.map((values) => values.reduce<number>((total, value) => total + (value ?? 0), 0));
    if (!isGstinShape(gstin)) {
      result.warnings.push({ row: sourceRow, reason: `GSTIN "${gstin}" does not look like a GSTIN` });
    }
    const phone = at(columns.supplierPhone);
    result.rows.push({
      supplierGstin: gstin,
      supplierName: at(columns.supplierName),
      invoiceNo,
      invoiceKey: invoiceKey(invoiceNo),
      invoiceDate,
      supplierPhone: phone || null,
      sourceRow,
      taxable,
      igst: igst ?? 0,
      cgst: cgst ?? 0,
      sgst: sgst ?? 0,
      cess: cess ?? 0,
    });
  });
  return { needsMapping: false, mapping: columns, result };
}
