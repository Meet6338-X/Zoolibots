import { formatRupees, itcOf } from "./money.ts";
import { finYearOf, invoiceKeyNoFy, panOf } from "./normalise.ts";
import type { LedgerStatus, RegisterInvoice, TwoBInvoice } from "./types.ts";

export type MatchStatus = Extract<LedgerStatus, "IN_2B" | "PROBABLE" | "AMOUNT_MISMATCH" | "ITC_BLOCKED" | "MISSING">;

export interface MatchResult<R extends RegisterInvoice = RegisterInvoice> {
  register: R;
  twoB: TwoBInvoice | null;
  tier: 1 | 2 | 3 | 4 | null;
  status: MatchStatus;
  reason: string;
}

export interface MatchReport<R extends RegisterInvoice = RegisterInvoice> {
  results: Array<MatchResult<R>>;
  extraIn2b: TwoBInvoice[];
}

export interface MatchOptions {
  /** Allowed difference per tax head and on taxable value. Default 100 paise (₹1). */
  tolerancePaise?: number;
}

const DATE_WINDOW_DAYS = 3;
const DAY_MS = 86_400_000;
const AMOUNT_HEADS = ["taxable", "igst", "cgst", "sgst", "cess"] as const;

type Invoice = RegisterInvoice | TwoBInvoice;

function sortKey(row: Invoice): string {
  const amounts = AMOUNT_HEADS.map((head) => row[head]).join("|");
  const source = "sourceRow" in row ? row.sourceRow : 0;
  return `${row.supplierGstin}|${row.invoiceDate}|${row.invoiceKey}|${row.invoiceNo}|${amounts}|${source}`;
}

/** Register or 2B rows in a fixed order independent of input order. */
export function canonical<T extends Invoice>(rows: ReadonlyArray<T>): T[] {
  return rows
    .map((row) => ({ row, key: sortKey(row) }))
    .sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0))
    .map(({ row }) => row);
}

function indexBy(pool: ReadonlyArray<TwoBInvoice>, keyOf: (row: TwoBInvoice) => string): Map<string, number[]> {
  const index = new Map<string, number[]>();
  pool.forEach((row, position) => {
    const key = keyOf(row);
    const list = index.get(key);
    if (list) {
      list.push(position);
    } else {
      index.set(key, [position]);
    }
  });
  return index;
}

function plural(days: number): string {
  return days === 1 ? "1 day" : `${days} days`;
}

/**
 * Match purchase-register invoices against GSTR-2B rows, tier by tier (docs/brain/10-phase1-plan.md, PR 2).
 * Each 2B row is used at most once. Inputs are sorted canonically first, so the output does not depend on input order.
 * T1 also accepts the neighbouring financial year within ±3 days, so 31 March vs 1 April stays an exact match.
 * T4 needs a one-to-one pairing: exactly one candidate for the register row, claimed by no other register row.
 */
export function match<R extends RegisterInvoice>(
  register: ReadonlyArray<R>,
  twoB: ReadonlyArray<TwoBInvoice>,
  options: MatchOptions = {},
): MatchReport<R> {
  const tolerance = options.tolerancePaise ?? 100;
  const rows = canonical(register);
  const pool = canonical(twoB);
  const used: boolean[] = Array.from({ length: pool.length }, () => false);
  const results: Array<MatchResult<R> | undefined> = Array.from({ length: rows.length });

  const dayNumbers = new Map<string, number>();
  const dayOf = (row: Invoice): number => {
    let day = dayNumbers.get(row.invoiceDate);
    if (day === undefined) {
      day = Math.round(Date.parse(row.invoiceDate) / DAY_MS);
      dayNumbers.set(row.invoiceDate, day);
    }
    return day;
  };
  const sameAmounts = (a: Invoice, b: Invoice) => AMOUNT_HEADS.every((head) => Math.abs(a[head] - b[head]) <= tolerance);
  const dayGap = (a: Invoice, b: Invoice) => Math.abs(dayOf(a) - dayOf(b));

  const byInvoice = indexBy(pool, (row) => `${row.supplierGstin}|${row.invoiceKey}`);
  const byInvoiceNoFy = indexBy(pool, (row) => `${row.supplierGstin}|${invoiceKeyNoFy(row.invoiceNo)}`);
  const byPan = indexBy(pool, (row) => `${panOf(row.supplierGstin)}|${invoiceKeyNoFy(row.invoiceNo)}`);
  const bySupplierDay = indexBy(pool, (row) => `${row.supplierGstin}|${dayOf(row)}`);

  const at = (position: number): TwoBInvoice => {
    const found = pool[position];
    if (!found) {
      throw new RangeError(`2B index ${position} out of range`);
    }
    return found;
  };

  /** Unused candidates passing `accept`, nearest invoice date first, then canonical order. */
  const candidates = (row: R, positions: ReadonlyArray<number> | undefined, accept: (candidate: TwoBInvoice) => boolean) =>
    (positions ?? [])
      .filter((position) => !used[position] && accept(at(position)))
      .sort((a, b) => dayGap(row, at(a)) - dayGap(row, at(b)) || a - b);

  const settle = (row: R, position: number, tier: 1 | 2 | 3 | 4, reason: string): MatchResult<R> => {
    const found = at(position);
    used[position] = true;
    if (!found.itcAvailable) {
      const blocked = found.reason ? `ITC not available in 2B (reason ${found.reason})` : "ITC not available in 2B";
      return { register: row, twoB: found, tier, status: "ITC_BLOCKED", reason: blocked };
    }
    if (tier >= 3) {
      return { register: row, twoB: found, tier, status: "PROBABLE", reason };
    }
    if (sameAmounts(row, found)) {
      return { register: row, twoB: found, tier, status: "IN_2B", reason };
    }
    const books = itcOf(row);
    const portal = itcOf(found);
    const differs =
      books === portal
        ? `taxable value ${formatRupees(row.taxable)} in books, ${formatRupees(found.taxable)} in 2B`
        : `ITC ${formatRupees(books)} in books, ${formatRupees(portal)} in 2B`;
    return { register: row, twoB: found, tier, status: "AMOUNT_MISMATCH", reason: `${reason}; amounts differ: ${differs}` };
  };

  const pass = (tier: 1 | 2 | 3 | 4, pick: (row: R) => { position: number; reason: string } | null) => {
    rows.forEach((row, index) => {
      if (results[index]) {
        return;
      }
      const picked = pick(row);
      if (picked) {
        results[index] = settle(row, picked.position, tier, picked.reason);
      }
    });
  };

  pass(1, (row) => {
    const [position] = candidates(
      row,
      byInvoice.get(`${row.supplierGstin}|${row.invoiceKey}`),
      (found) => finYearOf(found.invoiceDate) === finYearOf(row.invoiceDate) || dayGap(row, found) <= DATE_WINDOW_DAYS,
    );
    if (position === undefined) {
      return null;
    }
    const found = at(position);
    const base = found.invoiceNo === row.invoiceNo ? "exact" : "invoice no. normalised";
    const gap = dayGap(row, found);
    return { position, reason: gap === 0 ? base : `${base}, date differs by ${plural(gap)}` };
  });

  pass(2, (row) => {
    const [position] = candidates(
      row,
      byInvoiceNoFy.get(`${row.supplierGstin}|${invoiceKeyNoFy(row.invoiceNo)}`),
      (found) => dayGap(row, found) <= DATE_WINDOW_DAYS,
    );
    return position === undefined ? null : { position, reason: "FY prefix ignored" };
  });

  pass(3, (row) => {
    const [position] = candidates(
      row,
      byPan.get(`${panOf(row.supplierGstin)}|${invoiceKeyNoFy(row.invoiceNo)}`),
      (found) => found.supplierGstin !== row.supplierGstin && sameAmounts(row, found),
    );
    return position === undefined ? null : { position, reason: "same PAN, different GSTIN" };
  });

  const t4Candidates = new Map<number, number[]>();
  const claims = new Map<number, number>();
  rows.forEach((row, index) => {
    if (results[index]) {
      return;
    }
    const nearby: number[] = [];
    for (let offset = -DATE_WINDOW_DAYS; offset <= DATE_WINDOW_DAYS; offset += 1) {
      nearby.push(...(bySupplierDay.get(`${row.supplierGstin}|${dayOf(row) + offset}`) ?? []));
    }
    const found = candidates(row, nearby, (candidate) => sameAmounts(row, candidate));
    t4Candidates.set(index, found);
    for (const position of found) {
      claims.set(position, (claims.get(position) ?? 0) + 1);
    }
  });
  rows.forEach((row, index) => {
    const found = t4Candidates.get(index) ?? [];
    const [position] = found;
    if (found.length === 1 && position !== undefined && claims.get(position) === 1) {
      results[index] = settle(row, position, 4, "number differs, same supplier/date±3/amounts");
    }
  });

  return {
    results: rows.map(
      (row, index) => results[index] ?? { register: row, twoB: null, tier: null, status: "MISSING", reason: "not in GSTR-2B" },
    ),
    extraIn2b: pool.filter((_, position) => !used[position]),
  };
}
