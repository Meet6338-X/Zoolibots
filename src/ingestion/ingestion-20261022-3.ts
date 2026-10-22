// Zoolibots platform :: ingestion module
// feat(api): add animal registry pagination with cursor support
// build 2026-10-22 #3

import { z } from 'zod';

export const ingestionSchema202610223 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ingestion202610223 = z.infer<typeof ingestionSchema202610223>;

export function createIngestion202610223(input: Partial<Ingestion202610223>): Ingestion202610223 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-22T10:00:00.000Z',
    ...input,
  } as Ingestion202610223;
}

export function isIngestion202610223Active(record: Ingestion202610223): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ingestionRepository202610223 = {
  table: 'ingestion_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
