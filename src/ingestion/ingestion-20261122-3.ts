// Zoolibots platform :: ingestion module
// test(integration): cover alert deduplication window
// build 2026-11-22 #3

import { z } from 'zod';

export const ingestionSchema202611223 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ingestion202611223 = z.infer<typeof ingestionSchema202611223>;

export function createIngestion202611223(input: Partial<Ingestion202611223>): Ingestion202611223 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-22T10:00:00.000Z',
    ...input,
  } as Ingestion202611223;
}

export function isIngestion202611223Active(record: Ingestion202611223): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ingestionRepository202611223 = {
  table: 'ingestion_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
