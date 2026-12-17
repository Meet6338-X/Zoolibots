import { describe, expect, test } from "bun:test";
import { isAtRisk, itcDeadline } from "../../src/itc/deadline.ts";
import { carryForward, markNudged } from "../../src/itc/ledger.ts";
import type { LedgerEntry } from "../../src/itc/ledger.ts";
import type { RegisterInvoice, TwoBInvoice } from "../../src/itc/types.ts";
import { fixture2b, fixtureRegister } from "./fixtures.ts";

const NOVEMBER_TODAY = "2026-12-14";
const DECEMBER_TODAY = "2027-01-14";
const register = fixtureRegister("register-112026-tally.csv");
const november = carryForward([], register, fixture2b("2b-112026.json"), "112026", NOVEMBER_TODAY).entries;

const byInvoice = (entries: ReadonlyArray<LedgerEntry>, invoiceNo: string) => entries.find((entry) => entry.invoiceNo === invoiceNo);

function entryFor(invoiceNo: string, entries: ReadonlyArray<LedgerEntry> = november): LedgerEntry {
  const entry = byInvoice(entries, invoiceNo);
  if (!entry) {
    throw new Error(`no entry for ${invoiceNo}`);
  }
  return entry;
}

const supplier = "27AABCS1111A1Z3";
function bookRow(invoiceNo: string, overrides: Partial<RegisterInvoice> = {}): RegisterInvoice {
  return {
    supplierGstin: supplier,
    supplierName: "Shree Steel Traders",
    invoiceNo,
    invoiceKey: invoiceNo.replace("-", ""),
    invoiceDate: "2026-11-04",
    supplierPhone: null,
    sourceRow: 2,
    taxable: 100_000,
    igst: 0,
    cgst: 9_000,
    sgst: 9_000,
    cess: 0,
    ...overrides,
  };
}
function portalRow(invoiceNo: string, overrides: Partial<TwoBInvoice> = {}): TwoBInvoice {
  const { supplierPhone: _phone, sourceRow: _row, ...rest } = bookRow(invoiceNo);
  return {
    ...rest,
    invoiceValue: 118_000,
    itcAvailable: true,
    reverseCharge: false,
    supplierPeriod: "122026",
    supplierFiledOn: null,
    reason: null,
    ...overrides,
  };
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

  test("a malformed today throws instead of silently switching AT_RISK off", () => {
    expect(() => isAtRisk({ finYear: "2024-25" }, "15/10/2026")).toThrow(RangeError);
    expect(() => carryForward([], [], [], "112026", "2026-13-45")).toThrow(RangeError);
  });
});

describe("carryForward", () => {
  test("month 1: every register invoice becomes an entry with its match status", () => {
    expect(november).toHaveLength(10);
    expect(entryFor("SST/25-26/0131")).toMatchObject({
      id: "27AABCS1111A1Z3:2026-27:SST2526131",
      status: "MISSING",
      finYear: "2026-27",
      firstPeriod: "112026",
      lastCheckedPeriod: "112026",
      fixedInPeriod: null,
    });
  });

  test("month 2: a missing invoice that appears is FIXED, a nudged one still absent stays NUDGED", () => {
    const nudged = markNudged(november, [entryFor("BP-0320").id], "2026-12-15T10:00:00.000Z");
    const december = carryForward(nudged, [], fixture2b("2b-122026.json"), "122026", DECEMBER_TODAY);

    expect(entryFor("SST/25-26/0131", december.entries)).toMatchObject({
      status: "FIXED",
      fixedInPeriod: "122026",
      firstPeriod: "112026",
      lastCheckedPeriod: "122026",
    });
    expect(entryFor("BP-0320", december.entries)).toMatchObject({
      status: "NUDGED",
      nudgedAt: "2026-12-15T10:00:00.000Z",
      lastCheckedPeriod: "122026",
    });
    expect(december.entries).toHaveLength(november.length);
    expect(entryFor("SST/25-26/0114", december.entries)).toBe(entryFor("SST/25-26/0114"));
    expect(december.extraIn2b.map((row) => row.invoiceNo)).toEqual(["DL/960"]);
  });

  test("an FY 2025-26 invoice still NUDGED on 2026-10-15 becomes AT_RISK and keeps its nudge", () => {
    const old: LedgerEntry = { ...entryFor("BP-0320"), invoiceDate: "2026-02-10", finYear: "2025-26", status: "NUDGED", nudgedAt: "x" };
    const [entry] = carryForward([old], [], [], "102026", "2026-10-15").entries;
    expect(entry).toMatchObject({ status: "AT_RISK", nudgedAt: "x" });
  });

  test("re-listing the same register next month keeps IN_2B, FIXED-by-2B and blocked entries as they were", () => {
    const { entries } = carryForward(november, register, fixture2b("2b-122026.json"), "122026", DECEMBER_TODAY);
    expect(entryFor("SST/25-26/0114", entries)).toBe(entryFor("SST/25-26/0114"));
    expect(entryFor("SST/25-26/0131", entries)).toMatchObject({ status: "FIXED", fixedInPeriod: "122026" });
    expect(entryFor("DL/901", entries)).toMatchObject({ status: "ITC_BLOCKED", lastCheckedPeriod: "122026" });
    expect(entryFor("DL/905", entries)).toMatchObject({ status: "PROBABLE", twoB: { invoiceNo: "DL/0950" } });
  });

  test("a carried MISSING invoice keeps its exact match even when a new register row could guess it", () => {
    const month1 = carryForward([], [bookRow("X-1")], [], "112026", NOVEMBER_TODAY).entries;
    const { entries } = carryForward(month1, [bookRow("X-9")], [portalRow("X-1")], "122026", DECEMBER_TODAY);
    expect(entryFor("X-1", entries)).toMatchObject({ status: "FIXED", fixedInPeriod: "122026" });
    expect(entryFor("X-9", entries)).toMatchObject({ status: "MISSING" });
  });

  test("a carried AMOUNT_MISMATCH is FIXED when a later 2B has the corrected amounts", () => {
    const month1 = carryForward([], [bookRow("X-1")], [portalRow("X-1", { cgst: 8_000 })], "112026", NOVEMBER_TODAY).entries;
    expect(entryFor("X-1", month1).status).toBe("AMOUNT_MISMATCH");
    const fixed = carryForward(month1, [], [portalRow("X-1")], "122026", DECEMBER_TODAY).entries;
    expect(entryFor("X-1", fixed)).toMatchObject({ status: "FIXED", fixedInPeriod: "122026" });
    const unchanged = carryForward(month1, [], [], "122026", DECEMBER_TODAY).entries;
    expect(entryFor("X-1", unchanged)).toMatchObject({ status: "AMOUNT_MISMATCH", twoB: { cgst: 8_000 } });
  });

  test("a re-listed AMOUNT_MISMATCH with no new 2B row keeps its status but takes the corrected book amounts", () => {
    const month1 = carryForward([], [bookRow("X-1")], [portalRow("X-1", { cgst: 8_000 })], "112026", NOVEMBER_TODAY).entries;
    const { entries } = carryForward(month1, [bookRow("X-1", { cgst: 8_500 })], [], "122026", DECEMBER_TODAY);
    expect(entryFor("X-1", entries)).toMatchObject({ status: "AMOUNT_MISMATCH", cgst: 8_500, lastCheckedPeriod: "122026" });
  });

  test("duplicate invoices in one register get distinct ids", () => {
    const row = entryFor("SST/25-26/0114");
    const { entries } = carryForward([], [row, { ...row, sourceRow: 99 }], [], "112026", NOVEMBER_TODAY);
    expect(entries.map((entry) => entry.id)).toEqual(["27AABCS1111A1Z3:2026-27:SST2526114", "27AABCS1111A1Z3:2026-27:SST2526114#2"]);
  });

  test("the result does not depend on input order", () => {
    const twoB = fixture2b("2b-112026.json");
    const forward = carryForward([], register, twoB, "112026", NOVEMBER_TODAY);
    expect(carryForward([], [...register].reverse(), [...twoB].reverse(), "112026", NOVEMBER_TODAY)).toEqual(forward);
  });
});

describe("markNudged", () => {
  test("only open entries can be nudged", () => {
    const nudged = markNudged(november, november.map((entry) => entry.id), "2026-12-15T10:00:00.000Z");
    expect(nudged.filter((entry) => entry.nudgedAt !== null).map((entry) => entry.invoiceNo).sort()).toEqual(["BP-0320", "SST/25-26/0131"]);
    expect(entryFor("BP-0320", nudged).status).toBe("NUDGED");
    expect(entryFor("SST/25-26/0114", nudged)).toBe(entryFor("SST/25-26/0114"));
  });
});
