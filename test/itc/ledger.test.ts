import { describe, expect, test } from "bun:test";
import { isAtRisk, itcDeadline } from "../../src/itc/deadline.ts";
import { carryForward, markNudged } from "../../src/itc/ledger.ts";
import type { LedgerEntry } from "../../src/itc/ledger.ts";
import { match } from "../../src/itc/match.ts";
import { fixture2b, fixtureRegister } from "./fixtures.ts";

const NOVEMBER_TODAY = "2026-12-14";
const DECEMBER_TODAY = "2027-01-14";

const novemberEntries = carryForward(
  [],
  match(fixtureRegister("register-112026-tally.csv"), fixture2b("2b-112026.json")),
  "112026",
  NOVEMBER_TODAY,
);
const byInvoice = (entries: ReadonlyArray<LedgerEntry>, invoiceNo: string) => entries.find((entry) => entry.invoiceNo === invoiceNo);

function entryFor(invoiceNo: string): LedgerEntry {
  const entry = byInvoice(novemberEntries, invoiceNo);
  if (!entry) {
    throw new Error(`no entry for ${invoiceNo}`);
  }
  return entry;
}

describe("itcDeadline and isAtRisk", () => {
  test("Section 16(4): 30 November after the financial year ends", () => {
    expect(itcDeadline("2026-27")).toBe("2027-11-30");
    expect(itcDeadline("2025-26")).toBe("2026-11-30");
    expect(() => itcDeadline("2026")).toThrow(RangeError);
  });

  test("at risk from 60 days before the deadline, and after it", () => {
    expect(isAtRisk({ finYear: "2025-26" }, "2026-09-30")).toBe(false);
    expect(isAtRisk({ finYear: "2025-26" }, "2026-10-01")).toBe(true);
    expect(isAtRisk({ finYear: "2025-26" }, "2027-01-01")).toBe(true);
    expect(isAtRisk({ finYear: "2025-26" }, "2026-10-15", 30)).toBe(false);
  });
});

describe("carryForward", () => {
  test("month 1: every register invoice becomes an entry with its match status", () => {
    expect(novemberEntries).toHaveLength(10);
    expect(byInvoice(novemberEntries, "SST/25-26/0131")).toMatchObject({
      id: "27AABCS1111A1Z3:2026-27:SST2526131",
      status: "MISSING",
      finYear: "2026-27",
      firstPeriod: "112026",
      lastCheckedPeriod: "112026",
      fixedInPeriod: null,
    });
  });

  test("month 2: a missing invoice that appears is FIXED, a nudged one still absent stays NUDGED", () => {
    const nudged = markNudged(novemberEntries, [entryFor("BP-0320").id], "2026-12-15T10:00:00.000Z");
    const december = carryForward(nudged, match([], fixture2b("2b-122026.json")), "122026", DECEMBER_TODAY);

    expect(byInvoice(december, "SST/25-26/0131")).toMatchObject({
      status: "FIXED",
      fixedInPeriod: "122026",
      firstPeriod: "112026",
      lastCheckedPeriod: "122026",
    });
    expect(byInvoice(december, "BP-0320")).toMatchObject({
      status: "NUDGED",
      nudgedAt: "2026-12-15T10:00:00.000Z",
      lastCheckedPeriod: "122026",
    });
    expect(december).toHaveLength(novemberEntries.length);
    expect(byInvoice(december, "SST/25-26/0114")).toBe(byInvoice(novemberEntries, "SST/25-26/0114"));
  });

  test("an FY 2025-26 invoice still MISSING on 2026-10-15 becomes AT_RISK, and keeps its nudge", () => {
    const old: LedgerEntry = { ...entryFor("BP-0320"), invoiceDate: "2026-02-10", finYear: "2025-26", status: "NUDGED", nudgedAt: "x" };
    const [entry] = carryForward([old], match([], []), "102026", "2026-10-15");
    expect(entry).toMatchObject({ status: "AT_RISK", nudgedAt: "x" });
  });

  test("an invoice already in 2B stays closed when a later 2B does not list it", () => {
    const entries = carryForward(
      novemberEntries,
      match(fixtureRegister("register-112026-tally.csv"), fixture2b("2b-122026.json")),
      "122026",
      DECEMBER_TODAY,
    );
    expect(byInvoice(entries, "SST/25-26/0114")).toMatchObject({ status: "IN_2B", lastCheckedPeriod: "112026" });
    expect(byInvoice(entries, "SST/25-26/0131")).toMatchObject({ status: "FIXED", fixedInPeriod: "122026" });
    expect(byInvoice(entries, "DL/901")).toMatchObject({ status: "ITC_BLOCKED", lastCheckedPeriod: "122026" });
  });

  test("duplicate invoices in one register get distinct ids", () => {
    const row = entryFor("SST/25-26/0114");
    const entries = carryForward([], match([row, { ...row, sourceRow: 99 }], []), "112026", NOVEMBER_TODAY);
    expect(entries.map((entry) => entry.id)).toEqual(["27AABCS1111A1Z3:2026-27:SST2526114", "27AABCS1111A1Z3:2026-27:SST2526114#2"]);
  });
});

describe("markNudged", () => {
  test("only open entries can be nudged", () => {
    const ids = novemberEntries.map((entry) => entry.id);
    const nudged = markNudged(novemberEntries, ids, "2026-12-15T10:00:00.000Z");
    expect(nudged.filter((entry) => entry.nudgedAt !== null).map((entry) => entry.invoiceNo).sort()).toEqual(["BP-0320", "SST/25-26/0131"]);
    expect(byInvoice(nudged, "BP-0320")?.status).toBe("NUDGED");
    expect(byInvoice(nudged, "SST/25-26/0114")).toBe(byInvoice(novemberEntries, "SST/25-26/0114"));
  });
});
