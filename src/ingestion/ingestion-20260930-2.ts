// Zoolibots platform :: ingestion module
// test(integration): cover alert deduplication window
// build 2026-09-30 #2

import { z } from 'zod';

export const ingestionSchema202609302 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ingestion202609302 = z.infer<typeof ingestionSchema202609302>;

export function createIngestion202609302(input: Partial<Ingestion202609302>): Ingestion202609302 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-30T10:00:00.000Z',
    ...input,
  } as Ingestion202609302;
}

export function isIngestion202609302Active(record: Ingestion202609302): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ingestionRepository202609302 = {
  table: 'ingestion_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
