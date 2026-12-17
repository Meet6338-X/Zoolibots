import { describe, expect, test } from "bun:test";
import { match } from "../../src/itc/match.ts";
import type { MatchStatus } from "../../src/itc/match.ts";
import type { RegisterInvoice, TwoBInvoice } from "../../src/itc/types.ts";
import { fixture2b, fixtureRegister } from "./fixtures.ts";

const register = fixtureRegister("register-112026-tally.csv");
const november = fixture2b("2b-112026.json");
const report = match(register, november);

/** A deterministic shuffle: sort by a seeded hash of each position. */
function shuffled<T>(items: ReadonlyArray<T>, seed: number): T[] {
  return items
    .map((item, index) => ({ item, rank: Math.sin(seed * 9_973 + index * 7_919) }))
    .sort((a, b) => a.rank - b.rank)
    .map(({ item }) => item);
}

describe("match on the November fixtures", () => {
  test.each<[number, string, MatchStatus, string, string | null]>([
    [1, "SST/25-26/0114", "IN_2B", "exact", "SST/25-26/0114"],
    [2, "INV/0042", "IN_2B", "invoice no. normalised", "INV-42"],
    [3, "25-26/0207", "IN_2B", "FY prefix ignored", "207"],
    [4, "BP-0311", "AMOUNT_MISMATCH", "exact; amounts differ: ITC ₹9,000.00 in books, ₹8,000.00 in 2B", "BP-0311"],
    [5, "DL/889", "IN_2B", "invoice no. normalised", "DL889"],
    [6, "SST/25-26/0131", "MISSING", "not in GSTR-2B", null],
    [7, "BP-0320", "MISSING", "not in GSTR-2B", null],
    [8, "GC/7781", "PROBABLE", "same PAN, different GSTIN", "GC/7781"],
    [9, "DL/901", "ITC_BLOCKED", "ITC not available in 2B (reason P)", "DL/901"],
    [11, "DL/905", "PROBABLE", "number differs, same supplier/date±3/amounts", "DL/0950"],
  ])("case %i: %s → %s (%s)", (_case, invoiceNo, status, reason, twoBInvoiceNo) => {
    const result = report.results.find((entry) => entry.register.invoiceNo === invoiceNo);
    expect(result).toMatchObject({ status, reason });
    expect(result?.twoB?.invoiceNo ?? null).toBe(twoBInvoiceNo);
  });

  test("case 10: the 2B invoice missing from the books is listed in extraIn2b", () => {
    expect(report.extraIn2b.map((row) => row.invoiceNo)).toEqual(["SST/25-26/0150"]);
    expect(report.results).toHaveLength(register.length);
  });

  test("shuffling either input gives the identical report", () => {
    for (const seed of [1, 7, 42]) {
      expect(match(shuffled(register, seed), shuffled(november, seed + 1))).toEqual(report);
    }
  });
});

describe("match rules", () => {
  const supplier = "27AABCS1111A1Z3";
  const twoBRow = (overrides: Partial<TwoBInvoice> = {}): TwoBInvoice => ({
    supplierGstin: supplier,
    supplierName: "SHREE STEEL TRADERS",
    invoiceNo: "A-1",
    invoiceKey: "A1",
    invoiceDate: "2026-11-03",
    invoiceValue: 118_000,
    itcAvailable: true,
    reverseCharge: false,
    supplierPeriod: "112026",
    supplierFiledOn: null,
    reason: null,
    taxable: 100_000,
    igst: 0,
    cgst: 9_000,
    sgst: 9_000,
    cess: 0,
    ...overrides,
  });
  const registerRow = (overrides: Partial<RegisterInvoice> = {}): RegisterInvoice => {
    const { invoiceValue: _value, itcAvailable: _itc, reverseCharge: _rc, supplierPeriod: _p, supplierFiledOn: _f, reason: _r, ...rest } =
      twoBRow();
    return { ...rest, supplierPhone: null, sourceRow: 2, ...overrides };
  };

  test("two register rows cannot claim the same 2B row", () => {
    const result = match([registerRow(), registerRow({ sourceRow: 3 })], [twoBRow()]);
    expect(result.results.map((entry) => entry.status)).toEqual(["IN_2B", "MISSING"]);
  });

  test("T1 notes a date difference without changing the status", () => {
    const [result] = match([registerRow()], [twoBRow({ invoiceDate: "2026-11-05" })]).results;
    expect(result).toMatchObject({ status: "IN_2B", reason: "exact, date differs by 2 days" });
  });

  test("tolerance is ₹1 per head by default and configurable", () => {
    const off = twoBRow({ cgst: 8_899 });
    expect(match([registerRow()], [off]).results[0]?.status).toBe("AMOUNT_MISMATCH");
    expect(match([registerRow()], [off], { tolerancePaise: 101 }).results[0]?.status).toBe("IN_2B");
  });

  test("a taxable-only difference says so", () => {
    const [result] = match([registerRow()], [twoBRow({ taxable: 90_000 })]).results;
    expect(result?.reason).toBe("exact; amounts differ: taxable value ₹1,000.00 in books, ₹900.00 in 2B");
  });

  test("T4 needs exactly one candidate", () => {
    const candidates = [twoBRow({ invoiceNo: "X-1", invoiceKey: "X1" }), twoBRow({ invoiceNo: "X-2", invoiceKey: "X2" })];
    expect(match([registerRow()], candidates).results[0]?.status).toBe("MISSING");
    expect(match([registerRow()], candidates.slice(0, 1)).results[0]).toMatchObject({ status: "PROBABLE", tier: 4 });
  });

  test("T2 respects the ±3 day window", () => {
    const fyPrefixed = registerRow({ invoiceNo: "25-26/A-1", invoiceKey: "2526A1" });
    expect(match([fyPrefixed], [twoBRow({ invoiceDate: "2026-11-06" })]).results[0]?.status).toBe("IN_2B");
    expect(match([fyPrefixed], [twoBRow({ invoiceDate: "2026-11-07", taxable: 1 })]).results[0]?.status).toBe("MISSING");
  });

  test("an ITC-blocked 2B row overrides a probable match", () => {
    const otherNumber = twoBRow({ invoiceNo: "Z-9", invoiceKey: "Z9", itcAvailable: false, reason: "C" });
    expect(match([registerRow()], [otherNumber]).results[0]).toMatchObject({
      status: "ITC_BLOCKED",
      tier: 4,
      reason: "ITC not available in 2B (reason C)",
    });
  });

  test("T2 with different amounts is an AMOUNT_MISMATCH", () => {
    const fyPrefixed = registerRow({ invoiceNo: "25-26/A-1", invoiceKey: "2526A1" });
    expect(match([fyPrefixed], [twoBRow({ cgst: 8_000 })]).results[0]).toMatchObject({
      status: "AMOUNT_MISMATCH",
      tier: 2,
      reason: "FY prefix ignored; amounts differ: ITC ₹180.00 in books, ₹170.00 in 2B",
    });
  });

  test("T3 needs the amounts to agree", () => {
    const otherState = twoBRow({ supplierGstin: "24AABCS1111A1Z1" });
    expect(match([registerRow()], [otherState]).results[0]?.status).toBe("PROBABLE");
    expect(match([registerRow()], [{ ...otherState, cgst: 1 }]).results[0]?.status).toBe("MISSING");
  });

  test("T4 leaves both rows MISSING when two register rows could claim the same 2B row", () => {
    const rent = [registerRow({ invoiceNo: "R-5", invoiceKey: "R5" }), registerRow({ invoiceNo: "R-6", invoiceKey: "R6", sourceRow: 3 })];
    const result = match(rent, [twoBRow({ invoiceNo: "Z-7", invoiceKey: "Z7" })]);
    expect(result.results.map((entry) => entry.status)).toEqual(["MISSING", "MISSING"]);
    expect(result.extraIn2b.map((row) => row.invoiceNo)).toEqual(["Z-7"]);
  });

  test("T1 stays exact across 31 March / 1 April", () => {
    const march = registerRow({ invoiceDate: "2026-03-31" });
    expect(match([march], [twoBRow({ invoiceDate: "2026-04-01" })]).results[0]).toMatchObject({
      status: "IN_2B",
      tier: 1,
      reason: "exact, date differs by 1 day",
    });
  });

  test("one supplier with 5,000 × 5,000 unrelated invoices still matches in under a second", () => {
    const days = (index: number) => `2026-${String((index % 12) + 1).padStart(2, "0")}-${String((index % 28) + 1).padStart(2, "0")}`;
    const books = Array.from({ length: 5_000 }, (_, index) =>
      registerRow({ invoiceNo: `B/${index}`, invoiceKey: `B${index}`, invoiceDate: days(index), sourceRow: index + 2, taxable: 100_000 + index }),
    );
    const portal = Array.from({ length: 5_000 }, (_, index) =>
      twoBRow({ invoiceNo: `P/${index}`, invoiceKey: `P${index}`, invoiceDate: days(index + 3), taxable: 100_000 + index }),
    );
    const started = performance.now();
    const result = match(books, portal);
    expect(performance.now() - started).toBeLessThan(1_000);
    expect(result.results).toHaveLength(5_000);
  });

  test("5,000 × 5,000 rows match in under a second", () => {
    const suppliers = Array.from({ length: 250 }, (_, index) => `27S${String(index).padStart(4, "0")}XXXXX1Z5`);
    const big2b = Array.from({ length: 5_000 }, (_, index) =>
      twoBRow({
        supplierGstin: suppliers[index % suppliers.length] ?? supplier,
        invoiceNo: `INV/${index}`,
        invoiceKey: `INV${index}`,
        invoiceDate: `2026-11-${String((index % 28) + 1).padStart(2, "0")}`,
      }),
    );
    const bigRegister = big2b.map((row, index) => {
      const { supplierGstin, invoiceNo, invoiceKey, invoiceDate } = row;
      return registerRow({
        supplierGstin,
        invoiceNo: index % 10 === 0 ? `X/${index}` : invoiceNo,
        invoiceKey: index % 10 === 0 ? `X${index}` : invoiceKey,
        invoiceDate,
        sourceRow: index + 2,
      });
    });
    const started = performance.now();
    const result = match(bigRegister, big2b);
    const elapsed = performance.now() - started;
    expect(result.results.filter((entry) => entry.status === "IN_2B")).toHaveLength(4_500);
    expect(elapsed).toBeLessThan(1_000);
  });
});
