import { assertIsoDate, isAtRisk } from "./deadline.ts";
import { canonical, match } from "./match.ts";
import type { MatchOptions, MatchResult } from "./match.ts";
import { finYearOf } from "./normalise.ts";
import type { FinYear, LedgerStatus, Period, RegisterInvoice, TwoBInvoice } from "./types.ts";

export interface LedgerEntry extends RegisterInvoice {
  /** `${supplierGstin}:${finYear}:${invoiceKey}`, with `#2`, `#3`… for duplicates within one register. */
  id: string;
  finYear: FinYear;
  firstPeriod: Period;
  lastCheckedPeriod: Period;
  status: LedgerStatus;
  reason: string;
  twoB: TwoBInvoice | null;
  fixedInPeriod: Period | null;
  nudgedAt: string | null;
}

const CLOSED: ReadonlySet<LedgerStatus> = new Set(["IN_2B", "FIXED"]);
const FIXABLE: ReadonlySet<LedgerStatus> = new Set(["MISSING", "NUDGED", "AMOUNT_MISMATCH", "AT_RISK"]);
const OPEN: ReadonlySet<LedgerStatus> = new Set(["MISSING", "NUDGED", "AT_RISK"]);

export interface CarryForwardResult {
  entries: LedgerEntry[];
  /** 2B rows matched by neither this register nor any open earlier entry. */
  extraIn2b: TwoBInvoice[];
}

function entryId(row: RegisterInvoice): string {
  return `${row.supplierGstin}:${finYearOf(row.invoiceDate)}:${row.invoiceKey}`;
}

function nextEntry(before: LedgerEntry | undefined, result: MatchResult, id: string, period: Period, today: string): LedgerEntry {
  const { register } = result;
  const fresh: LedgerEntry = {
    ...register,
    id,
    finYear: finYearOf(register.invoiceDate),
    firstPeriod: before?.firstPeriod ?? period,
    lastCheckedPeriod: period,
    status: result.status,
    reason: result.reason,
    twoB: result.twoB,
    fixedInPeriod: before?.fixedInPeriod ?? null,
    nudgedAt: before?.nudgedAt ?? null,
  };
  if (before && result.status === "IN_2B" && FIXABLE.has(before.status)) {
    return { ...fresh, status: "FIXED", fixedInPeriod: period };
  }
  if (result.status !== "MISSING") {
    return fresh;
  }
  if (before && !OPEN.has(before.status)) {
    return { ...fresh, status: before.status, reason: before.reason, twoB: before.twoB };
  }
  if (isAtRisk(fresh, today)) {
    return { ...fresh, status: "AT_RISK" };
  }
  return before ? { ...fresh, status: before.status } : fresh;
}

/**
 * Fold one period into the ledger. The new register and every earlier entry not yet settled (MISSING, NUDGED,
 * AT_RISK, AMOUNT_MISMATCH) that the register no longer lists are matched together in one pass, so an exact match is
 * never lost to a weaker guess. Entries already IN_2B or FIXED are left as they are; entries are never deleted.
 * `today` (ISO yyyy-mm-dd) decides AT_RISK against the Section 16(4) deadline.
 */
export function carryForward(
  previous: ReadonlyArray<LedgerEntry>,
  register: ReadonlyArray<RegisterInvoice>,
  twoB: ReadonlyArray<TwoBInvoice>,
  period: Period,
  today: string,
  options: MatchOptions = {},
): CarryForwardResult {
  assertIsoDate(today);
  const before = new Map(previous.map((entry) => [entry.id, entry]));
  const next = new Map(before);
  const ids = new Map<RegisterInvoice, string>();
  const seen = new Map<string, number>();
  const listed = new Set<string>();

  for (const row of canonical(register)) {
    const base = entryId(row);
    const count = (seen.get(base) ?? 0) + 1;
    seen.set(base, count);
    const id = count === 1 ? base : `${base}#${count}`;
    listed.add(id);
    const earlier = before.get(id);
    if (!earlier || !CLOSED.has(earlier.status)) {
      ids.set(row, id);
    }
  }
  for (const entry of previous) {
    if (FIXABLE.has(entry.status) && !listed.has(entry.id)) {
      ids.set(entry, entry.id);
    }
  }

  const report = match([...ids.keys()], twoB, options);
  for (const result of report.results) {
    const id = ids.get(result.register);
    if (id === undefined) {
      throw new Error(`matched a row that was never submitted: ${entryId(result.register)}`);
    }
    next.set(id, nextEntry(before.get(id), result, id, period, today));
  }

  return {
    entries: [...next.values()].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)),
    extraIn2b: report.extraIn2b,
  };
}

/** Record that the user sent a reminder for these entries. Only MISSING, NUDGED and AT_RISK entries can be nudged. */
export function markNudged(entries: ReadonlyArray<LedgerEntry>, ids: ReadonlyArray<string>, at: string): LedgerEntry[] {
  const chosen = new Set(ids);
  return entries.map((entry) => {
    if (!chosen.has(entry.id) || !OPEN.has(entry.status)) {
      return entry;
    }
    return { ...entry, status: entry.status === "MISSING" ? "NUDGED" : entry.status, nudgedAt: at };
  });
}
