import { describe, expect, test } from "bun:test";
import { parseCsv } from "../../src/itc/csv.ts";
import {
  finYearOf,
  invoiceKey,
  invoiceKeyNoFy,
  isGstinShape,
  normaliseGstin,
  panOf,
  parseAmount,
  parseIndianDate,
  parsePeriod,
  toPaise,
} from "../../src/itc/normalise.ts";

describe("invoice keys", () => {
  test.each([
    ["INV/0042", "INV-42"],
    ["SST/25-26/0114", "sst 25-26 0114"],
    ["DL/889", "DL889"],
    ["BP-0311", "bp_311"],
  ])("invoiceKey(%p) === invoiceKey(%p)", (left, right) => {
    expect(invoiceKey(left)).toBe(invoiceKey(right));
  });

  test("strips leading zeros per digit run before dropping separators", () => {
    expect(invoiceKey("INV/0042")).toBe("INV42");
    expect(invoiceKey("SST/25-26/0114")).toBe("SST2526114");
    expect(invoiceKey("A/0/00")).toBe("A00");
  });

  test.each([
    ["SST/25-26/0114", "SST/0114"],
    ["25-26/0207", "207"],
    ["FY2025-26/0207", "207"],
    ["INV/2526/7", "INV7"],
  ])("invoiceKeyNoFy(%p) === invoiceKeyNoFy(%p)", (withFy, without) => {
    expect(invoiceKeyNoFy(withFy)).toBe(invoiceKeyNoFy(without));
  });

  test("the plan's worked examples: SST/25-26/0114 gives SST114 and 0114 gives 114", () => {
    expect(invoiceKeyNoFy("SST/25-26/0114")).toBe("SST114");
    expect(invoiceKeyNoFy("0114")).toBe("114");
  });

  test("keeps year pairs that are not consecutive", () => {
    expect(invoiceKeyNoFy("BP/25-27/1")).toBe("BP25271");
    expect(invoiceKeyNoFy("DL/0950")).toBe("DL950");
  });
});

describe("GSTIN", () => {
  test("normalises case and spaces, checks shape, extracts PAN", () => {
    expect(normaliseGstin(" 27aabcs1111a1z3 ")).toBe("27AABCS1111A1Z3");
    expect(isGstinShape("27AABCS1111A1Z3")).toBe(true);
    expect(isGstinShape("27AABCS1111A1X3")).toBe(false);
    expect(panOf("27AABCC3333C1Z7")).toBe(panOf("24AABCC3333C1Z9"));
    expect(panOf("27AABCC3333C1Z7")).toBe("AABCC3333C");
  });
});

describe("dates and periods", () => {
  test.each([
    ["03-11-2026", "2026-11-03"],
    ["3/11/2026", "2026-11-03"],
    ["3-Nov-26", "2026-11-03"],
    ["03-Nov-2026", "2026-11-03"],
    ["2026-11-03", "2026-11-03"],
    ["46329", "2026-11-03"],
  ])("parseIndianDate(%p) is %p", (text, iso) => {
    expect(parseIndianDate(text)).toBe(iso);
  });

  test.each(["31-02-2026", "13/13/2026", "yesterday", "", "3-Foo-26"])("rejects %p", (text) => {
    expect(parseIndianDate(text)).toBeNull();
  });

  test("finYearOf follows the April-March year", () => {
    expect(finYearOf("2027-03-31")).toBe("2026-27");
    expect(finYearOf("2026-04-01")).toBe("2026-27");
    expect(finYearOf("2026-11-03")).toBe("2026-27");
    expect(finYearOf("2099-12-01")).toBe("2099-00");
  });

  test("parsePeriod reads portal and Excel period labels", () => {
    expect(parsePeriod("112026")).toBe("112026");
    expect(parsePeriod("Nov'26")).toBe("112026");
    expect(parsePeriod("November 2026")).toBe("112026");
    expect(parsePeriod("132026")).toBeNull();
  });
});

describe("amounts", () => {
  test("toPaise rounds rupee numbers to integer paise", () => {
    expect(toPaise(1800.6)).toBe(180060);
    expect(toPaise(0.29)).toBe(29);
    expect(toPaise(100000)).toBe(10000000);
  });

  test.each([
    ["1,00,000.00", 10000000],
    ["₹ 9,000.50", 900050],
    ["(1,234.50)", -123450],
    ["-1234.50", -123450],
    ["1,18,000.00 Cr", 11800000],
    ["59,000.00 Dr", 5900000],
    ["", 0],
  ])("parseAmount(%p) is %p", (text, paise) => {
    expect(parseAmount(text)).toBe(paise);
  });

  test("parseAmount rejects text that is not a number", () => {
    expect(parseAmount("N/A")).toBeNull();
    expect(parseAmount("12.3.4")).toBeNull();
  });
});

describe("parseCsv", () => {
  test("handles quotes, embedded commas and newlines, CRLF and a BOM", () => {
    expect(parseCsv('\uFEFFa,"b,c","d ""q"""\r\n"line\nbreak",,x\n')).toEqual([
      ["a", "b,c", 'd "q"'],
      ["line\nbreak", "", "x"],
    ]);
  });
});
