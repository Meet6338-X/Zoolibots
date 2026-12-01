// Zoolibots platform :: db module
// feat(habitat): compute carrying capacity from vegetation index
// build 2026-12-01 #1

import { z } from 'zod';

export const dbSchema202612011 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Db202612011 = z.infer<typeof dbSchema202612011>;

export function createDb202612011(input: Partial<Db202612011>): Db202612011 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-01T10:00:00.000Z',
    ...input,
  } as Db202612011;
}

export function isDb202612011Active(record: Db202612011): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const dbRepository202612011 = {
  table: 'db_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
