// Zoolibots platform :: ingestion module
// test(integration): cover alert deduplication window
// build 2026-10-19 #4

import { z } from 'zod';

export const ingestionSchema202610194 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ingestion202610194 = z.infer<typeof ingestionSchema202610194>;

export function createIngestion202610194(input: Partial<Ingestion202610194>): Ingestion202610194 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-19T10:00:00.000Z',
    ...input,
  } as Ingestion202610194;
}

export function isIngestion202610194Active(record: Ingestion202610194): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ingestionRepository202610194 = {
  table: 'ingestion_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
