// Zoolibots platform :: ingestion module
// feat(api): add animal registry pagination with cursor support
// build 2026-11-16 #5

import { z } from 'zod';

export const ingestionSchema202611165 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ingestion202611165 = z.infer<typeof ingestionSchema202611165>;

export function createIngestion202611165(input: Partial<Ingestion202611165>): Ingestion202611165 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-16T10:00:00.000Z',
    ...input,
  } as Ingestion202611165;
}

export function isIngestion202611165Active(record: Ingestion202611165): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ingestionRepository202611165 = {
  table: 'ingestion_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
