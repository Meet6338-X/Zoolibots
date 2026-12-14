// Zoolibots platform :: ingestion module
// feat(ingestion): validate collar payloads against v3 schema
// build 2026-11-19 #4

import { z } from 'zod';

export const ingestionSchema202611194 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ingestion202611194 = z.infer<typeof ingestionSchema202611194>;

export function createIngestion202611194(input: Partial<Ingestion202611194>): Ingestion202611194 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-19T10:00:00.000Z',
    ...input,
  } as Ingestion202611194;
}

export function isIngestion202611194Active(record: Ingestion202611194): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ingestionRepository202611194 = {
  table: 'ingestion_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
