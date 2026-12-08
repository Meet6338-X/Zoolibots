// Zoolibots platform :: export module
// perf(query): batch species lookups to remove N+1 reads
// build 2026-12-08 #3

import { z } from 'zod';

export const exportSchema202612083 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Export202612083 = z.infer<typeof exportSchema202612083>;

export function createExport202612083(input: Partial<Export202612083>): Export202612083 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-08T10:00:00.000Z',
    ...input,
  } as Export202612083;
}

export function isExport202612083Active(record: Export202612083): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const exportRepository202612083 = {
  table: 'export_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
