import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parseCsv } from "../../src/itc/csv.ts";
import { parse2bJson } from "../../src/itc/parse-2b-json.ts";
import { parseRegisterRows } from "../../src/itc/parse-register-rows.ts";
import type { RegisterInvoice, TwoBInvoice } from "../../src/itc/types.ts";

const DIR = join(import.meta.dir, "..", "fixtures", "itc");

export const fixtureText = (name: string): string => readFileSync(join(DIR, name), "utf8");
export const fixtureRows = (name: string): string[][] => parseCsv(fixtureText(name));

export function fixtureRegister(name: string): RegisterInvoice[] {
  const parsed = parseRegisterRows(fixtureRows(name));
  if (parsed.needsMapping) {
    throw new Error(`${name} needs a column mapping`);
  }
  return parsed.result.rows;
}

export const fixture2b = (name: string): TwoBInvoice[] => parse2bJson(fixtureText(name)).invoices.rows;
