import type { FinYear, Paise } from "./types.ts";

const GSTIN_SHAPE = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
const SEPARATORS = /[\s/\\\-_.#:]/g;
const FY_TOKEN = /(?<!\d)(?:FY)?\s?(?:20)?(\d{2})\s?[-/]?\s?(?:20)?(\d{2})(?!\d)/gi;
const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const EXCEL_EPOCH_UTC = Date.UTC(1899, 11, 30);
const DAY_MS = 86_400_000;

export function normaliseGstin(value: string): string {
  return value.toUpperCase().replace(/\s+/g, "");
}

/** Shape check only; Phase 1 does not verify the checksum digit. */
export function isGstinShape(value: string): boolean {
  return GSTIN_SHAPE.test(value);
}

export function panOf(gstin: string): string {
  return gstin.slice(2, 12);
}

/** Uppercase, drop leading zeros from every digit run, then drop separators: INV/0042 and INV-42 both give INV42. */
export function invoiceKey(value: string): string {
  return value
    .toUpperCase()
    .trim()
    .replace(/\d+/g, (run) => run.replace(/^0+(?=\d)/, ""))
    .replace(SEPARATORS, "");
}

/** invoiceKey after removing a financial-year token whose two years are consecutive (25-26, 2025-26, 2526). */
export function invoiceKeyNoFy(value: string): string {
  const withoutFy = value.replace(FY_TOKEN, (token, first: string, second: string) =>
    (Number(first) + 1) % 100 === Number(second) ? "" : token,
  );
  return invoiceKey(withoutFy);
}

function isoDate(year: number, month: number, day: number): string | null {
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
    return null;
  }
  return date.toISOString().slice(0, 10);
}

/**
 * Accepts dd-mm-yyyy, dd/mm/yyyy, d-MMM-yy or d-MMM-yyyy (Tally), yyyy-mm-dd and Excel serial numbers.
 * Returns an ISO yyyy-mm-dd date, or null when the text is not a real date.
 */
export function parseIndianDate(value: string): string | null {
  const text = value.trim();
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (iso) {
    return isoDate(Number(iso[1]), Number(iso[2]), Number(iso[3]));
  }
  const numeric = /^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/.exec(text);
  if (numeric) {
    return isoDate(Number(numeric[3]), Number(numeric[2]), Number(numeric[1]));
  }
  const named = /^(\d{1,2})[-\s/]([A-Za-z]{3})[A-Za-z]*[-\s/'](\d{2}|\d{4})$/.exec(text);
  if (named) {
    const month = MONTHS.indexOf((named[2] ?? "").toLowerCase()) + 1;
    const year = (named[3] ?? "").length === 2 ? 2000 + Number(named[3]) : Number(named[3]);
    return month === 0 ? null : isoDate(year, month, Number(named[1]));
  }
  const serial = /^\d{5}(?:\.\d+)?$/.exec(text);
  if (serial) {
    return new Date(EXCEL_EPOCH_UTC + Math.floor(Number(text)) * DAY_MS).toISOString().slice(0, 10);
  }
  return null;
}

/** Rupees as a JSON number (at most 2 decimals) to integer paise. */
export function toPaise(rupees: number): Paise {
  return Math.round(rupees * 100);
}

/**
 * A rupee amount as printed in a register cell: strips commas, ₹ and spaces; "(1,234.50)" and "-1234.50" are negative;
 * a trailing Cr or Dr is dropped and the absolute value kept. Blank means 0. Returns null when it is not a number.
 */
export function parseAmount(value: string): Paise | null {
  let text = value.replace(/[,₹\s]/g, "");
  if (text === "") {
    return 0;
  }
  const drCr = /(Cr|Dr)$/i.test(text);
  text = text.replace(/(Cr|Dr)$/i, "");
  const bracketed = /^\((.*)\)$/.exec(text);
  const signed = bracketed ? `-${bracketed[1]}` : text;
  if (!/^-?\d+(\.\d+)?$/.test(signed)) {
    return null;
  }
  const paise = toPaise(Number(signed));
  return drCr ? Math.abs(paise) : paise;
}

/** The Indian financial year (April to March) of an ISO date: 2026-11-03 is "2026-27". */
export function finYearOf(isoDateText: string): FinYear {
  const year = Number(isoDateText.slice(0, 4));
  const month = Number(isoDateText.slice(5, 7));
  const start = month >= 4 ? year : year - 1;
  return `${start}-${String((start + 1) % 100).padStart(2, "0")}`;
}

/** MMYYYY from "112026", "Nov'26", "Nov-26", "Nov 2026" or "November 2026"; null otherwise. */
export function parsePeriod(value: string): string | null {
  const text = value.trim();
  if (/^(0[1-9]|1[0-2])\d{4}$/.test(text)) {
    return text;
  }
  const named = /^([A-Za-z]{3})[A-Za-z]*['\s-]*(\d{2}|\d{4})$/.exec(text);
  if (!named) {
    return null;
  }
  const month = MONTHS.indexOf((named[1] ?? "").toLowerCase()) + 1;
  const year = (named[2] ?? "").length === 2 ? 2000 + Number(named[2]) : Number(named[2]);
  return month === 0 ? null : `${String(month).padStart(2, "0")}${year}`;
}
