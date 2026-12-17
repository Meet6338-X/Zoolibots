import { describe, expect, test } from "bun:test";
import { parse2bJson } from "../../src/itc/parse-2b-json.ts";
import { parse2bRows } from "../../src/itc/parse-2b-rows.ts";
import { TwoBFormatError } from "../../src/itc/types.ts";
import type { TwoBInvoice } from "../../src/itc/types.ts";
import { fixtureRows, fixtureText } from "./fixtures.ts";

const byKey = (rows: ReadonlyArray<TwoBInvoice>) =>
  [...rows].sort((a, b) => `${a.supplierGstin}${a.invoiceKey}`.localeCompare(`${b.supplierGstin}${b.invoiceKey}`));

describe("parse2bJson", () => {
  const november = parse2bJson(fixtureText("2b-112026.json"));

  test("reads the b2b invoices, period and recipient, and counts other sections", () => {
    expect(november.gstin).toBe("27AAAPZ0001Z1Z5");
    expect(november.period).toBe("112026");
    expect(november.invoices.rows).toHaveLength(9);
    expect(november.invoices.skipped).toEqual([]);
    expect(november.invoices.unsupportedSections).toEqual({ cdnr: 1 });
  });

  test("maps one invoice to canonical paise and flags", () => {
    const blocked = november.invoices.rows.find((row) => row.invoiceNo === "DL/901");
    expect(blocked).toEqual({
      supplierGstin: "27AABCD4444D1Z5",
      supplierName: "DECCAN LOGISTICS",
      invoiceNo: "DL/901",
      invoiceKey: "DL901",
      invoiceDate: "2026-11-15",
      invoiceValue: 1180000,
      itcAvailable: false,
      reverseCharge: false,
      supplierPeriod: "112026",
      supplierFiledOn: "2026-12-11",
      reason: "P",
      taxable: 1000000,
      igst: 0,
      cgst: 90000,
      sgst: 90000,
      cess: 0,
    });
  });

  test("accepts docdata at the top level", () => {
    const { data } = JSON.parse(fixtureText("2b-112026.json")) as { data: unknown };
    const topLevel = parse2bJson(JSON.stringify(data));
    expect(topLevel.invoices.rows).toEqual(november.invoices.rows);
    expect(topLevel.period).toBe("112026");
  });

  test("sums items[] when the invoice has no top-level amounts", () => {
    const text = JSON.stringify({
      docdata: {
        b2b: [
          {
            ctin: "27AABCS1111A1Z3",
            inv: [
              {
                inum: "OLD-1",
                dt: "01-11-2026",
                items: [
                  { txval: 1000, cgst: 90, sgst: 90 },
                  { txval: 500.5, cgst: 25.03, sgst: 25.03, cess: 1 },
                ],
              },
            ],
          },
        ],
      },
    });
    const [invoice] = parse2bJson(text).invoices.rows;
    expect(invoice).toMatchObject({ taxable: 150050, igst: 0, cgst: 11503, sgst: 11503, cess: 100, itcAvailable: true });
  });

  test("skips invoices without a GSTIN, number or valid date, with reasons", () => {
    const text = JSON.stringify({
      docdata: {
        b2b: [
          { trdnm: "NO GSTIN", inv: [{ inum: "X-1", dt: "01-11-2026" }] },
          { ctin: "27AABCS1111A1Z3", inv: [{ dt: "01-11-2026" }, { inum: "X-3", dt: "31-11-2026" }] },
        ],
      },
    });
    expect(parse2bJson(text).invoices.skipped).toEqual([
      { row: 1, reason: "no supplier GSTIN (ctin)" },
      { row: 2, reason: "no invoice number (inum)" },
      { row: 3, reason: 'invoice date "31-11-2026" is not a date' },
    ]);
  });

  test.each(["{}", "not json at all", '{"data":{"gstin":"x"}}'])("throws TwoBFormatError on %p", (text) => {
    expect(() => parse2bJson(text)).toThrow(TwoBFormatError);
  });
});

describe("parse2bRows (GSTR-2B Excel B2B sheet)", () => {
  test("gives the same canonical invoices as the JSON download", () => {
    const fromCsv = parse2bRows(fixtureRows("2b-112026-b2b.csv"));
    const fromJson = parse2bJson(fixtureText("2b-112026.json")).invoices.rows;
    expect(fromCsv.skipped).toEqual([]);
    expect(byKey(fromCsv.rows)).toEqual(byKey(fromJson));
  });

  test("lists the missing required columns", () => {
    const rows = [["GSTIN of supplier", "Invoice details", "Taxable Value"], ["", "Invoice number", ""]];
    expect(() => parse2bRows(rows)).toThrow(/invoice date, integrated tax, central tax, state\/ut tax/);
  });

  test("throws when no header row is found", () => {
    expect(() => parse2bRows([["Date", "Amount"]])).toThrow(TwoBFormatError);
  });
});
