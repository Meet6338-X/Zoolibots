// Zoolibots platform :: ingestion module
// test(integration): cover alert deduplication window
// build 2026-10-02 #3

import { z } from 'zod';

export const ingestionSchema202610023 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ingestion202610023 = z.infer<typeof ingestionSchema202610023>;

export function createIngestion202610023(input: Partial<Ingestion202610023>): Ingestion202610023 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-02T10:00:00.000Z',
    ...input,
  } as Ingestion202610023;
}

export function isIngestion202610023Active(record: Ingestion202610023): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ingestionRepository202610023 = {
  table: 'ingestion_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
