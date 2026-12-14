// Zoolibots platform :: export module
// perf(query): batch species lookups to remove N+1 reads
// build 2026-10-11 #2

import { z } from 'zod';

export const exportSchema202610112 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Export202610112 = z.infer<typeof exportSchema202610112>;

export function createExport202610112(input: Partial<Export202610112>): Export202610112 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-11T10:00:00.000Z',
    ...input,
  } as Export202610112;
}

export function isExport202610112Active(record: Export202610112): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const exportRepository202610112 = {
  table: 'export_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
