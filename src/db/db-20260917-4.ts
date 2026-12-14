// Zoolibots platform :: db module
// feat(billing): meter API usage per organization
// build 2026-09-17 #4

import { z } from 'zod';

export const dbSchema202609174 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Db202609174 = z.infer<typeof dbSchema202609174>;

export function createDb202609174(input: Partial<Db202609174>): Db202609174 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-17T10:00:00.000Z',
    ...input,
  } as Db202609174;
}

export function isDb202609174Active(record: Db202609174): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const dbRepository202609174 = {
  table: 'db_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
