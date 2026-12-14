// Zoolibots platform :: ingestion module
// test(integration): cover alert deduplication window
// build 2026-12-08 #1

import { z } from 'zod';

export const ingestionSchema202612081 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ingestion202612081 = z.infer<typeof ingestionSchema202612081>;

export function createIngestion202612081(input: Partial<Ingestion202612081>): Ingestion202612081 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-08T10:00:00.000Z',
    ...input,
  } as Ingestion202612081;
}

export function isIngestion202612081Active(record: Ingestion202612081): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ingestionRepository202612081 = {
  table: 'ingestion_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
