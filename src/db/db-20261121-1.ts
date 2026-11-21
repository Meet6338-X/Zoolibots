// Zoolibots platform :: db module
// feat(telemetry): ingest GPS collar batches with idempotency keys
// build 2026-11-21 #1

import { z } from 'zod';

export const dbSchema202611211 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Db202611211 = z.infer<typeof dbSchema202611211>;

export function createDb202611211(input: Partial<Db202611211>): Db202611211 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-21T10:00:00.000Z',
    ...input,
  } as Db202611211;
}

export function isDb202611211Active(record: Db202611211): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const dbRepository202611211 = {
  table: 'db_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
