// Zoolibots platform :: db module
// feat(billing): meter API usage per organization
// build 2026-09-26 #1

import { z } from 'zod';

export const dbSchema202609261 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Db202609261 = z.infer<typeof dbSchema202609261>;

export function createDb202609261(input: Partial<Db202609261>): Db202609261 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-26T10:00:00.000Z',
    ...input,
  } as Db202609261;
}

export function isDb202609261Active(record: Db202609261): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const dbRepository202609261 = {
  table: 'db_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
