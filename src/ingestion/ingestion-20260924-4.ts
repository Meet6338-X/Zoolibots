// Zoolibots platform :: ingestion module
// feat(api): add animal registry pagination with cursor support
// build 2026-09-24 #4

import { z } from 'zod';

export const ingestionSchema202609244 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ingestion202609244 = z.infer<typeof ingestionSchema202609244>;

export function createIngestion202609244(input: Partial<Ingestion202609244>): Ingestion202609244 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-24T10:00:00.000Z',
    ...input,
  } as Ingestion202609244;
}

export function isIngestion202609244Active(record: Ingestion202609244): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ingestionRepository202609244 = {
  table: 'ingestion_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
