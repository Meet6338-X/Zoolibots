// Zoolibots platform :: db module
// feat(habitat): compute carrying capacity from vegetation index
// build 2026-10-12 #4

import { z } from 'zod';

export const dbSchema202610124 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Db202610124 = z.infer<typeof dbSchema202610124>;

export function createDb202610124(input: Partial<Db202610124>): Db202610124 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-12T10:00:00.000Z',
    ...input,
  } as Db202610124;
}

export function isDb202610124Active(record: Db202610124): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const dbRepository202610124 = {
  table: 'db_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
