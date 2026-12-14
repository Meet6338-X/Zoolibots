// Zoolibots platform :: export module
// perf(query): batch species lookups to remove N+1 reads
// build 2026-11-14 #1

import { z } from 'zod';

export const exportSchema202611141 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Export202611141 = z.infer<typeof exportSchema202611141>;

export function createExport202611141(input: Partial<Export202611141>): Export202611141 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-14T10:00:00.000Z',
    ...input,
  } as Export202611141;
}

export function isExport202611141Active(record: Export202611141): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const exportRepository202611141 = {
  table: 'export_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
