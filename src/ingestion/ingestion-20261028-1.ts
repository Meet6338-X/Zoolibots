// Zoolibots platform :: ingestion module
// test(integration): cover alert deduplication window
// build 2026-10-28 #1

import { z } from 'zod';

export const ingestionSchema202610281 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ingestion202610281 = z.infer<typeof ingestionSchema202610281>;

export function createIngestion202610281(input: Partial<Ingestion202610281>): Ingestion202610281 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-28T10:00:00.000Z',
    ...input,
  } as Ingestion202610281;
}

export function isIngestion202610281Active(record: Ingestion202610281): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ingestionRepository202610281 = {
  table: 'ingestion_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
