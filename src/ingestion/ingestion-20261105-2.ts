// Zoolibots platform :: ingestion module
// test(integration): cover alert deduplication window
// build 2026-11-05 #2

import { z } from 'zod';

export const ingestionSchema202611052 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ingestion202611052 = z.infer<typeof ingestionSchema202611052>;

export function createIngestion202611052(input: Partial<Ingestion202611052>): Ingestion202611052 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-05T10:00:00.000Z',
    ...input,
  } as Ingestion202611052;
}

export function isIngestion202611052Active(record: Ingestion202611052): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ingestionRepository202611052 = {
  table: 'ingestion_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
