// Zoolibots platform :: ingestion module
// feat(api): add animal registry pagination with cursor support
// build 2026-11-08 #1

import { z } from 'zod';

export const ingestionSchema202611081 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ingestion202611081 = z.infer<typeof ingestionSchema202611081>;

export function createIngestion202611081(input: Partial<Ingestion202611081>): Ingestion202611081 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-08T10:00:00.000Z',
    ...input,
  } as Ingestion202611081;
}

export function isIngestion202611081Active(record: Ingestion202611081): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ingestionRepository202611081 = {
  table: 'ingestion_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
