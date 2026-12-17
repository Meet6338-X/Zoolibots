import type { FinYear } from "./types.ts";

const DAY_MS = 86_400_000;

/**
 * Last day to claim ITC for invoices of a financial year under Section 16(4): 30 November after the year ends.
 * Expected rule, pending the CA review listed in docs/brain/10-phase1-plan.md.
 */
export function itcDeadline(finYear: FinYear): string {
  const start = /^(\d{4})-\d{2}$/.exec(finYear);
  if (!start) {
    throw new RangeError(`"${finYear}" is not a financial year like 2026-27`);
  }
  return `${Number(start[1]) + 1}-11-30`;
}

export function assertIsoDate(value: string): void {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(Date.parse(value))) {
    throw new RangeError(`"${value}" is not an ISO date like 2026-12-14`);
  }
}

/** Whole days from one ISO date to another; negative when `to` is earlier. */
function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(to) - Date.parse(from)) / DAY_MS);
}

/** True from `windowDays` before the deadline onwards, including after it has passed. */
export function isAtRisk(entry: { finYear: FinYear }, today: string, windowDays = 60): boolean {
  assertIsoDate(today);
  return daysBetween(today, itcDeadline(entry.finYear)) <= windowDays;
}
