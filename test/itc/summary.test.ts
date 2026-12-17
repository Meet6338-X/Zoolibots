import { describe, expect, test } from "bun:test";
import { carryForward } from "../../src/itc/ledger.ts";
import { match } from "../../src/itc/match.ts";
import { stuckBySupplier } from "../../src/itc/summary.ts";
import { fixture2b, fixtureRegister } from "./fixtures.ts";

describe("stuckBySupplier", () => {
  const entries = carryForward(
    [],
    match(fixtureRegister("register-112026-tally.csv"), fixture2b("2b-112026.json")),
    "112026",
    "2026-12-14",
  );
  const stuck = stuckBySupplier(entries);

  test("A ₹7,200 (case 6), then B ₹3,600 + ₹1,000 (cases 7 and 4); blocked and probable rows are not counted", () => {
    expect(stuck).toEqual([
      { supplierGstin: "27AABCS1111A1Z3", supplierName: "Shree Steel Traders", invoices: 1, itcStuck: 720_000 },
      { supplierGstin: "27AABCB2222B1Z1", supplierName: "Bharat Packaging", invoices: 2, itcStuck: 460_000 },
    ]);
  });

  test("the headline total is ₹11,800", () => {
    expect(stuck.reduce((total, supplier) => total + supplier.itcStuck, 0)).toBe(1_180_000);
  });
});
