import type { LedgerEntry } from "./ledger.ts";
import { itcOf } from "./money.ts";
import type { Paise } from "./types.ts";

export interface SupplierStuck {
  supplierGstin: string;
  supplierName: string;
  invoices: number;
  itcStuck: Paise;
}

/**
 * ITC this entry keeps you from claiming: all of it while MISSING, NUDGED or AT_RISK; the shortfall when the 2B
 * amount is lower (AMOUNT_MISMATCH). ITC_BLOCKED, PROBABLE and extra 2B rows are reported separately, not here.
 */
export function stuckItc(entry: Pick<LedgerEntry, "status" | "twoB" | "igst" | "cgst" | "sgst" | "cess">): Paise {
  switch (entry.status) {
    case "MISSING":
    case "NUDGED":
    case "AT_RISK":
      return itcOf(entry);
    case "AMOUNT_MISMATCH":
      return Math.max(0, itcOf(entry) - (entry.twoB ? itcOf(entry.twoB) : 0));
    default:
      return 0;
  }
}

/** Suppliers holding up ITC, largest amount first (ties by GSTIN). Suppliers with nothing stuck are left out. */
export function stuckBySupplier(entries: ReadonlyArray<LedgerEntry>): SupplierStuck[] {
  const bySupplier = new Map<string, SupplierStuck>();
  for (const entry of entries) {
    const stuck = stuckItc(entry);
    if (stuck === 0) {
      continue;
    }
    const current = bySupplier.get(entry.supplierGstin);
    if (current) {
      current.invoices += 1;
      current.itcStuck += stuck;
      current.supplierName ||= entry.supplierName;
    } else {
      bySupplier.set(entry.supplierGstin, {
        supplierGstin: entry.supplierGstin,
        supplierName: entry.supplierName,
        invoices: 1,
        itcStuck: stuck,
      });
    }
  }
  return [...bySupplier.values()].sort(
    (a, b) => b.itcStuck - a.itcStuck || (a.supplierGstin < b.supplierGstin ? -1 : a.supplierGstin > b.supplierGstin ? 1 : 0),
  );
}
