import { describe, expect, test } from "bun:test";
import { parseRegisterRows } from "../../src/itc/parse-register-rows.ts";
import type { ColumnMapping, RegisterParse } from "../../src/itc/parse-register-rows.ts";
import type { RegisterInvoice } from "../../src/itc/types.ts";
import { fixtureRows } from "./fixtures.ts";

function parsed(result: RegisterParse) {
  if (result.needsMapping) {
    throw new Error(`expected a resolved mapping, missing ${result.missing.join(", ")}`);
  }
  return result;
}

const withoutSourceRow = (rows: ReadonlyArray<RegisterInvoice>) => rows.map(({ sourceRow: _sourceRow, ...rest }) => rest);

describe("parseRegisterRows on the Tally export", () => {
  const tally = parsed(parseRegisterRows(fixtureRows("register-112026-tally.csv")));
  const rows = tally.result.rows;

  test("reads the 10 registered-supplier invoices", () => {
    expect(rows.map((row) => row.invoiceNo)).toEqual([
      "SST/25-26/0114",
      "INV/0042",
      "25-26/0207",
      "BP-0311",
      "DL/889",
      "SST/25-26/0131",
      "BP-0320",
      "GC/7781",
      "DL/901",
      "DL/905",
    ]);
  });

  test("sums both CGST and SGST ledger columns and strips Cr", () => {
    expect(rows.find((row) => row.invoiceNo === "BP-0311")).toMatchObject({ taxable: 5000000, cgst: 450000, sgst: 450000, igst: 0 });
    expect(rows[0]).toMatchObject({ taxable: 10000000, cgst: 900000, sgst: 900000 });
    expect(rows.find((row) => row.invoiceNo === "DL/889")?.cgst).toBe(180060);
  });

  test("uses the supplier invoice number and date, never Voucher No. or the voucher date", () => {
    expect(tally.mapping.invoiceNo).toBe(4);
    expect(tally.mapping.invoiceDate).toBe(5);
    expect(rows[0]).toMatchObject({ invoiceNo: "SST/25-26/0114", invoiceKey: "SST2526114", invoiceDate: "2026-11-03", sourceRow: 5 });
  });

  test("skips the no-GSTIN row and the Grand Total row with reasons", () => {
    expect(tally.result.skipped).toEqual([
      { row: 11, reason: "no GSTIN (unregistered supplier, no ITC)" },
      { row: 16, reason: "total or summary row" },
    ]);
    expect(tally.result.warnings).toEqual([]);
  });

  test("the generic (Zoho-style) export gives the same rows", () => {
    const generic = parsed(parseRegisterRows(fixtureRows("register-112026-generic.csv")));
    expect(withoutSourceRow(generic.result.rows)).toEqual(withoutSourceRow(rows));
    expect(generic.result.skipped.map((note) => note.reason)).toEqual([
      "no GSTIN (unregistered supplier, no ITC)",
      "total or summary row",
    ]);
  });
});

describe("mapping fallback", () => {
  const voucherOnly = [
    ["Date", "Particulars", "Voucher No.", "GSTIN/UIN", "Taxable Value", "CGST", "SGST"],
    ["3-Nov-26", "Shree Steel Traders", "101", "27AABCS1111A1Z3", "100.00", "9.00", "9.00"],
  ];

  test("a register whose only number column is Voucher No. needs mapping", () => {
    const result = parseRegisterRows(voucherOnly);
    expect(result).toMatchObject({ needsMapping: true, missing: ["invoiceNo"] });
    if (result.needsMapping) {
      expect(result.headers).toEqual(voucherOnly[0] ?? []);
      expect(result.guesses).toMatchObject({ supplierGstin: 3, invoiceDate: 0, taxable: 4, cgst: [5], sgst: [6] });
    }
  });

  test("an explicit mapping resolves it on the second pass", () => {
    const mapping: ColumnMapping = {
      headerRow: 0,
      supplierGstin: 3,
      invoiceNo: 2,
      invoiceDate: 0,
      taxable: 4,
      igst: [],
      cgst: [5],
      sgst: [6],
      cess: [],
      supplierName: 1,
      supplierPhone: null,
    };
    const result = parsed(parseRegisterRows(voucherOnly, mapping));
    expect(result.result.rows).toEqual([
      {
        supplierGstin: "27AABCS1111A1Z3",
        supplierName: "Shree Steel Traders",
        invoiceNo: "101",
        invoiceKey: "101",
        invoiceDate: "2026-11-03",
        supplierPhone: null,
        sourceRow: 2,
        taxable: 10000,
        igst: 0,
        cgst: 900,
        sgst: 900,
        cess: 0,
      },
    ]);
  });

  test("warns on a GSTIN with the wrong shape but keeps the row; skips rows with bad dates or amounts", () => {
    const rows = [
      ["Bill Number", "Bill Date", "Vendor GSTIN", "Taxable Amount", "IGST", "Mobile"],
      ["B-1", "03/11/2026", "27ABC", "100", "18", "+91 98200 00000"],
      ["B-2", "31/11/2026", "27AABCS1111A1Z3", "100", "18", ""],
      ["B-3", "03/11/2026", "27AABCS1111A1Z3", "abc", "18", ""],
    ];
    const result = parsed(parseRegisterRows(rows)).result;
    expect(result.rows.map((row) => [row.invoiceNo, row.supplierPhone])).toEqual([["B-1", "+91 98200 00000"]]);
    expect(result.warnings).toEqual([{ row: 2, reason: 'GSTIN "27ABC" does not look like a GSTIN' }]);
    expect(result.skipped).toEqual([
      { row: 3, reason: 'invoice date "31/11/2026" is not a date' },
      { row: 4, reason: "an amount is not a number" },
    ]);
  });
});
