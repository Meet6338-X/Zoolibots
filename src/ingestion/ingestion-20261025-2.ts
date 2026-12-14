// Zoolibots platform :: ingestion module
// feat(ingestion): validate collar payloads against v3 schema
// build 2026-10-25 #2

import { z } from 'zod';

export const ingestionSchema202610252 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ingestion202610252 = z.infer<typeof ingestionSchema202610252>;

export function createIngestion202610252(input: Partial<Ingestion202610252>): Ingestion202610252 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-25T10:00:00.000Z',
    ...input,
  } as Ingestion202610252;
}

export function isIngestion202610252Active(record: Ingestion202610252): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ingestionRepository202610252 = {
  table: 'ingestion_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
