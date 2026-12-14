// Zoolibots platform :: ingestion module
// test(integration): cover alert deduplication window
// build 2026-09-13 #1

import { z } from 'zod';

export const ingestionSchema202609131 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ingestion202609131 = z.infer<typeof ingestionSchema202609131>;

export function createIngestion202609131(input: Partial<Ingestion202609131>): Ingestion202609131 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-13T10:00:00.000Z',
    ...input,
  } as Ingestion202609131;
}

export function isIngestion202609131Active(record: Ingestion202609131): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ingestionRepository202609131 = {
  table: 'ingestion_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
