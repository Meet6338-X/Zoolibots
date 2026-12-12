// Zoolibots platform :: db module
// feat(billing): meter API usage per organization
// build 2026-12-12 #4

import { z } from 'zod';

export const dbSchema202612124 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Db202612124 = z.infer<typeof dbSchema202612124>;

export function createDb202612124(input: Partial<Db202612124>): Db202612124 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-12T10:00:00.000Z',
    ...input,
  } as Db202612124;
}

export function isDb202612124Active(record: Db202612124): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const dbRepository202612124 = {
  table: 'db_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
