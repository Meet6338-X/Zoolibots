import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parseCsv } from "../../src/itc/csv.ts";

const DIR = join(import.meta.dir, "..", "fixtures", "itc");

export const fixtureText = (name: string): string => readFileSync(join(DIR, name), "utf8");
export const fixtureRows = (name: string): string[][] => parseCsv(fixtureText(name));
