// Zoolibots platform :: export module
// perf(query): batch species lookups to remove N+1 reads
// build 2026-09-13 #3

import { z } from 'zod';

export const exportSchema202609133 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Export202609133 = z.infer<typeof exportSchema202609133>;

export function createExport202609133(input: Partial<Export202609133>): Export202609133 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-13T10:00:00.000Z',
    ...input,
  } as Export202609133;
}

export function isExport202609133Active(record: Export202609133): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const exportRepository202609133 = {
  table: 'export_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
