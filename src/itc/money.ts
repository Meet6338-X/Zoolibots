import type { Paise, TaxAmounts } from "./types.ts";

const RUPEES = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 2 });

export function itcOf(amounts: Pick<TaxAmounts, "igst" | "cgst" | "sgst" | "cess">): Paise {
  return amounts.igst + amounts.cgst + amounts.sgst + amounts.cess;
}

/** 100000 paise → "₹1,000.00", with Indian digit grouping (₹1,00,000.00). */
export function formatRupees(paise: Paise): string {
  return RUPEES.format(paise / 100);
}
