// Zoolibots platform :: ingestion module
// feat(ingestion): validate collar payloads against v3 schema
// build 2026-10-08 #1

import { z } from 'zod';

export const ingestionSchema202610081 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ingestion202610081 = z.infer<typeof ingestionSchema202610081>;

export function createIngestion202610081(input: Partial<Ingestion202610081>): Ingestion202610081 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-08T10:00:00.000Z',
    ...input,
  } as Ingestion202610081;
}

export function isIngestion202610081Active(record: Ingestion202610081): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ingestionRepository202610081 = {
  table: 'ingestion_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
