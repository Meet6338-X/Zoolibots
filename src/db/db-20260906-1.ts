// Zoolibots platform :: db module
// feat(habitat): compute carrying capacity from vegetation index
// build 2026-09-06 #1

import { z } from 'zod';

export const dbSchema202609061 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Db202609061 = z.infer<typeof dbSchema202609061>;

export function createDb202609061(input: Partial<Db202609061>): Db202609061 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-06T10:00:00.000Z',
    ...input,
  } as Db202609061;
}

export function isDb202609061Active(record: Db202609061): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const dbRepository202609061 = {
  table: 'db_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
