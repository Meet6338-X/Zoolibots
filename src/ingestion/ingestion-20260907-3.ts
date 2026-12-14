// Zoolibots platform :: ingestion module
// feat(api): add animal registry pagination with cursor support
// build 2026-09-07 #3

import { z } from 'zod';

export const ingestionSchema202609073 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ingestion202609073 = z.infer<typeof ingestionSchema202609073>;

export function createIngestion202609073(input: Partial<Ingestion202609073>): Ingestion202609073 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-07T10:00:00.000Z',
    ...input,
  } as Ingestion202609073;
}

export function isIngestion202609073Active(record: Ingestion202609073): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ingestionRepository202609073 = {
  table: 'ingestion_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
