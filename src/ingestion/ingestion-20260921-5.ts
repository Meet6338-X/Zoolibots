// Zoolibots platform :: ingestion module
// test(integration): cover alert deduplication window
// build 2026-09-21 #5

import { z } from 'zod';

export const ingestionSchema202609215 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ingestion202609215 = z.infer<typeof ingestionSchema202609215>;

export function createIngestion202609215(input: Partial<Ingestion202609215>): Ingestion202609215 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-21T10:00:00.000Z',
    ...input,
  } as Ingestion202609215;
}

export function isIngestion202609215Active(record: Ingestion202609215): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ingestionRepository202609215 = {
  table: 'ingestion_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
