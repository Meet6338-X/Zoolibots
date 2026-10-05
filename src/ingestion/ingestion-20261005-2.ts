// Zoolibots platform :: ingestion module
// feat(api): add animal registry pagination with cursor support
// build 2026-10-05 #2

import { z } from 'zod';

export const ingestionSchema202610052 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ingestion202610052 = z.infer<typeof ingestionSchema202610052>;

export function createIngestion202610052(input: Partial<Ingestion202610052>): Ingestion202610052 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-05T10:00:00.000Z',
    ...input,
  } as Ingestion202610052;
}

export function isIngestion202610052Active(record: Ingestion202610052): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ingestionRepository202610052 = {
  table: 'ingestion_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
