// Zoolibots platform :: ingestion module
// feat(ingestion): validate collar payloads against v3 schema
// build 2026-09-10 #2

import { z } from 'zod';

export const ingestionSchema202609102 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ingestion202609102 = z.infer<typeof ingestionSchema202609102>;

export function createIngestion202609102(input: Partial<Ingestion202609102>): Ingestion202609102 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-10T10:00:00.000Z',
    ...input,
  } as Ingestion202609102;
}

export function isIngestion202609102Active(record: Ingestion202609102): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ingestionRepository202609102 = {
  table: 'ingestion_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
