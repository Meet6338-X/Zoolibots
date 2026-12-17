import { isAtRisk } from "./deadline.ts";
import { match } from "./match.ts";
import type { MatchReport, MatchResult } from "./match.ts";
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
  if (before && CLOSED.has(before.status)) {
    return before;
  }
  if (before && result.status === "IN_2B" && FIXABLE.has(before.status)) {
    return { ...fresh, status: "FIXED", fixedInPeriod: period };
  }
  if (result.status !== "MISSING") {
    return fresh;
  }
  if (before && !OPEN.has(before.status)) {
    return { ...before, lastCheckedPeriod: period };
  }
  if (isAtRisk(fresh, today)) {
    return { ...fresh, status: "AT_RISK" };
  }
  return before ? { ...fresh, status: before.status } : fresh;
}

/**
 * Fold one period's match into the ledger. Open entries from earlier periods (MISSING, NUDGED, AT_RISK) that the new
 * register no longer lists are re-checked against this period's unused 2B rows. Entries are never deleted.
 * `today` (ISO date) decides AT_RISK against the Section 16(4) deadline.
 */
export function carryForward(
  previous: ReadonlyArray<LedgerEntry>,
  report: MatchReport,
  period: Period,
  today: string,
): LedgerEntry[] {
  const before = new Map(previous.map((entry) => [entry.id, entry]));
  const next = new Map(before);
  const seen = new Map<string, number>();
  const touched = new Set<string>();

  for (const result of report.results) {
    const base = entryId(result.register);
    const count = (seen.get(base) ?? 0) + 1;
    seen.set(base, count);
    const id = count === 1 ? base : `${base}#${count}`;
    touched.add(id);
    next.set(id, nextEntry(before.get(id), result, id, period, today));
  }

  const open = previous.filter((entry) => OPEN.has(entry.status) && !touched.has(entry.id));
  for (const result of match(open, report.extraIn2b).results) {
    next.set(result.register.id, nextEntry(result.register, result, result.register.id, period, today));
  }

  return [...next.values()].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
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
