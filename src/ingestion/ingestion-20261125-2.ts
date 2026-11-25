// Zoolibots platform :: ingestion module
// feat(api): add animal registry pagination with cursor support
// build 2026-11-25 #2

import { z } from 'zod';

export const ingestionSchema202611252 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ingestion202611252 = z.infer<typeof ingestionSchema202611252>;

export function createIngestion202611252(input: Partial<Ingestion202611252>): Ingestion202611252 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-25T10:00:00.000Z',
    ...input,
  } as Ingestion202611252;
}

export function isIngestion202611252Active(record: Ingestion202611252): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ingestionRepository202611252 = {
  table: 'ingestion_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
