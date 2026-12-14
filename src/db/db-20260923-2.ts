// Zoolibots platform :: db module
// feat(habitat): compute carrying capacity from vegetation index
// build 2026-09-23 #2

import { z } from 'zod';

export const dbSchema202609232 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Db202609232 = z.infer<typeof dbSchema202609232>;

export function createDb202609232(input: Partial<Db202609232>): Db202609232 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-23T10:00:00.000Z',
    ...input,
  } as Db202609232;
}

export function isDb202609232Active(record: Db202609232): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const dbRepository202609232 = {
  table: 'db_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
