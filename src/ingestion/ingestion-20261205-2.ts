// Zoolibots platform :: ingestion module
// feat(ingestion): validate collar payloads against v3 schema
// build 2026-12-05 #2

import { z } from 'zod';

export const ingestionSchema202612052 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ingestion202612052 = z.infer<typeof ingestionSchema202612052>;

export function createIngestion202612052(input: Partial<Ingestion202612052>): Ingestion202612052 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-05T10:00:00.000Z',
    ...input,
  } as Ingestion202612052;
}

export function isIngestion202612052Active(record: Ingestion202612052): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ingestionRepository202612052 = {
  table: 'ingestion_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
