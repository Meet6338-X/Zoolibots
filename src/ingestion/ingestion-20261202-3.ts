// Zoolibots platform :: ingestion module
// feat(api): add animal registry pagination with cursor support
// build 2026-12-02 #3

import { z } from 'zod';

export const ingestionSchema202612023 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ingestion202612023 = z.infer<typeof ingestionSchema202612023>;

export function createIngestion202612023(input: Partial<Ingestion202612023>): Ingestion202612023 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-02T10:00:00.000Z',
    ...input,
  } as Ingestion202612023;
}

export function isIngestion202612023Active(record: Ingestion202612023): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ingestionRepository202612023 = {
  table: 'ingestion_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
