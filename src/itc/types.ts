export type Paise = number;
export type Period = string;
export type FinYear = string;

export interface TaxAmounts {
  taxable: Paise;
  igst: Paise;
  cgst: Paise;
  sgst: Paise;
  cess: Paise;
}

export interface TwoBInvoice extends TaxAmounts {
  supplierGstin: string;
  supplierName: string;
  invoiceNo: string;
  invoiceKey: string;
  invoiceDate: string;
  invoiceValue: Paise;
  itcAvailable: boolean;
  reverseCharge: boolean;
  supplierPeriod: Period | null;
  supplierFiledOn: string | null;
  reason: string | null;
}

export interface RegisterInvoice extends TaxAmounts {
  supplierGstin: string;
  supplierName: string;
  invoiceNo: string;
  invoiceKey: string;
  invoiceDate: string;
  supplierPhone: string | null;
  sourceRow: number;
}

export type LedgerStatus =
  | "IN_2B"
  | "PROBABLE"
  | "AMOUNT_MISMATCH"
  | "ITC_BLOCKED"
  | "MISSING"
  | "NUDGED"
  | "FIXED"
  | "AT_RISK";

export interface RowNote {
  row: number;
  reason: string;
}

export interface ParseResult<T> {
  rows: T[];
  skipped: RowNote[];
  /** Rows kept but worth a look, e.g. a GSTIN with an unusual shape. */
  warnings: RowNote[];
  unsupportedSections: Record<string, number>;
}

/** The file is not a GSTR-2B in a shape we can read. The message is shown to the user as is. */
export class TwoBFormatError extends Error {
  override name = "TwoBFormatError";
}
