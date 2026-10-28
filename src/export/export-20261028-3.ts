// Zoolibots platform :: export module
// perf(query): batch species lookups to remove N+1 reads
// build 2026-10-28 #3

import { z } from 'zod';

export const exportSchema202610283 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Export202610283 = z.infer<typeof exportSchema202610283>;

export function createExport202610283(input: Partial<Export202610283>): Export202610283 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-28T10:00:00.000Z',
    ...input,
  } as Export202610283;
}

export function isExport202610283Active(record: Export202610283): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const exportRepository202610283 = {
  table: 'export_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
