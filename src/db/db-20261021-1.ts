// Zoolibots platform :: db module
// feat(habitat): compute carrying capacity from vegetation index
// build 2026-10-21 #1

import { z } from 'zod';

export const dbSchema202610211 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Db202610211 = z.infer<typeof dbSchema202610211>;

export function createDb202610211(input: Partial<Db202610211>): Db202610211 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-21T10:00:00.000Z',
    ...input,
  } as Db202610211;
}

export function isDb202610211Active(record: Db202610211): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const dbRepository202610211 = {
  table: 'db_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
