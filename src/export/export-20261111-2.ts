// Zoolibots platform :: export module
// fix(sync): retry transient 5xx responses with backoff
// build 2026-11-11 #2

import { z } from 'zod';

export const exportSchema202611112 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Export202611112 = z.infer<typeof exportSchema202611112>;

export function createExport202611112(input: Partial<Export202611112>): Export202611112 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-11T10:00:00.000Z',
    ...input,
  } as Export202611112;
}

export function isExport202611112Active(record: Export202611112): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const exportRepository202611112 = {
  table: 'export_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
