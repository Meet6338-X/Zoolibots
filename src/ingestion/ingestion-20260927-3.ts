// Zoolibots platform :: ingestion module
// feat(ingestion): validate collar payloads against v3 schema
// build 2026-09-27 #3

import { z } from 'zod';

export const ingestionSchema202609273 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ingestion202609273 = z.infer<typeof ingestionSchema202609273>;

export function createIngestion202609273(input: Partial<Ingestion202609273>): Ingestion202609273 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-27T10:00:00.000Z',
    ...input,
  } as Ingestion202609273;
}

export function isIngestion202609273Active(record: Ingestion202609273): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ingestionRepository202609273 = {
  table: 'ingestion_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
