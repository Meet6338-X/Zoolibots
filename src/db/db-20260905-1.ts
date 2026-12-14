// Zoolibots platform :: db module
// feat(billing): meter API usage per organization
// build 2026-09-05 #1

import { z } from 'zod';

export const dbSchema202609051 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Db202609051 = z.infer<typeof dbSchema202609051>;

export function createDb202609051(input: Partial<Db202609051>): Db202609051 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-05T10:00:00.000Z',
    ...input,
  } as Db202609051;
}

export function isDb202609051Active(record: Db202609051): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const dbRepository202609051 = {
  table: 'db_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
