import { z } from "zod";
import { invoiceKey, normaliseGstin, parseIndianDate, toPaise } from "./normalise.ts";
import { TwoBFormatError } from "./types.ts";
import type { ParseResult, Period, RowNote, TaxAmounts, TwoBInvoice } from "./types.ts";

const amount = z.union([z.number(), z.string().regex(/^-?\d+(\.\d+)?$/).transform(Number)]).optional();

const taxSchema = z.object({ txval: amount, igst: amount, cgst: amount, sgst: amount, cess: amount });

const invoiceSchema = taxSchema.extend({
  inum: z.string().optional(),
  dt: z.string().optional(),
  val: amount,
  rev: z.string().optional(),
  itcavl: z.string().optional(),
  rsn: z.string().optional(),
  items: z.array(taxSchema).optional(),
});

const supplierSchema = z.object({
  ctin: z.string().optional(),
  trdnm: z.string().optional(),
  supprd: z.string().optional(),
  supfildt: z.string().optional(),
  inv: z.array(z.unknown()).default([]),
});

const docdataSchema = z.record(z.string(), z.unknown());
const listSchema = z.array(z.unknown());

const envelopeSchema = z.object({
  gstin: z.string().optional(),
  rtnprd: z.string().optional(),
  docdata: docdataSchema.optional(),
});

const rootSchema = envelopeSchema.extend({ data: envelopeSchema.optional() });

const NESTED_LISTS = ["inv", "nt", "doc", "docs", "items"] as const;

export interface TwoBJson {
  gstin: string;
  period: Period;
  invoices: ParseResult<TwoBInvoice>;
}

type Taxes = z.infer<typeof taxSchema>;

function taxAmounts(invoice: z.infer<typeof invoiceSchema>): TaxAmounts {
  const heads: Array<keyof Taxes> = ["txval", "igst", "cgst", "sgst", "cess"];
  const hasTopLevel = heads.some((head) => invoice[head] !== undefined);
  const source: Array<Taxes> = hasTopLevel || !invoice.items ? [invoice] : invoice.items;
  const sum = (head: keyof Taxes) => source.reduce((total, line) => total + toPaise(line[head] ?? 0), 0);
  return { taxable: sum("txval"), igst: sum("igst"), cgst: sum("cgst"), sgst: sum("sgst"), cess: sum("cess") };
}

/** How many documents a non-B2B section holds: suppliers wrap them in inv/nt lists, IMPG lists them directly. */
function countDocuments(entries: ReadonlyArray<unknown>): number {
  let count = 0;
  for (const entry of entries) {
    const parsed = z.record(z.string(), z.unknown()).safeParse(entry);
    const list = parsed.success
      ? NESTED_LISTS.map((key) => listSchema.safeParse(parsed.data[key])).find((result) => result.success)
      : undefined;
    count += list?.success ? list.data.length : 1;
  }
  return count;
}

/** Parse the GSTR-2B JSON the GST portal downloads. Phase 1 reads the b2b section and counts the others. */
export function parse2bJson(text: string): TwoBJson {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new TwoBFormatError("This file is not valid JSON. Download the GSTR-2B JSON again from the GST portal.");
  }
  const root = rootSchema.safeParse(raw);
  if (!root.success) {
    throw new TwoBFormatError("This JSON is not a GSTR-2B download.");
  }
  const envelope = root.data.data?.docdata ? root.data.data : root.data;
  const docdata = envelope.docdata;
  if (!docdata) {
    throw new TwoBFormatError("This JSON has no GSTR-2B documents (no docdata section).");
  }

  const rows: Array<TwoBInvoice> = [];
  const skipped: Array<RowNote> = [];
  const unsupportedSections: Record<string, number> = {};
  for (const [section, value] of Object.entries(docdata)) {
    const entries = listSchema.safeParse(value);
    if (section !== "b2b" && entries.success && entries.data.length > 0) {
      unsupportedSections[section] = countDocuments(entries.data);
    }
  }
  const b2b = listSchema.safeParse(docdata.b2b);

  let position = 0;
  for (const supplierEntry of b2b.success ? b2b.data : []) {
    const supplier = supplierSchema.safeParse(supplierEntry);
    if (!supplier.success) {
      position += 1;
      skipped.push({ row: position, reason: "supplier entry is not in the expected shape" });
      continue;
    }
    const { ctin, trdnm, supprd, supfildt, inv } = supplier.data;
    for (const invoiceEntry of inv) {
      position += 1;
      const parsed = invoiceSchema.safeParse(invoiceEntry);
      if (!parsed.success) {
        skipped.push({ row: position, reason: "invoice is not in the expected shape" });
        continue;
      }
      const invoice = parsed.data;
      const invoiceDate = invoice.dt ? parseIndianDate(invoice.dt) : null;
      if (!ctin) {
        skipped.push({ row: position, reason: "no supplier GSTIN (ctin)" });
      } else if (!invoice.inum) {
        skipped.push({ row: position, reason: "no invoice number (inum)" });
      } else if (!invoiceDate) {
        skipped.push({ row: position, reason: `invoice date "${invoice.dt ?? ""}" is not a date` });
      } else {
        rows.push({
          supplierGstin: normaliseGstin(ctin),
          supplierName: trdnm ?? "",
          invoiceNo: invoice.inum,
          invoiceKey: invoiceKey(invoice.inum),
          invoiceDate,
          invoiceValue: toPaise(invoice.val ?? 0),
          itcAvailable: invoice.itcavl !== "N",
          reverseCharge: invoice.rev === "Y",
          supplierPeriod: supprd ?? null,
          supplierFiledOn: supfildt ? parseIndianDate(supfildt) : null,
          reason: invoice.rsn ? invoice.rsn : null,
          ...taxAmounts(invoice),
        });
      }
    }
  }

  return {
    gstin: normaliseGstin(envelope.gstin ?? ""),
    period: envelope.rtnprd ?? "",
    invoices: { rows, skipped, warnings: [], unsupportedSections },
  };
}
