// Zoolibots platform :: db module
// feat(billing): meter API usage per organization
// build 2026-11-01 #1

import { z } from 'zod';

export const dbSchema202611011 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Db202611011 = z.infer<typeof dbSchema202611011>;

export function createDb202611011(input: Partial<Db202611011>): Db202611011 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-01T10:00:00.000Z',
    ...input,
  } as Db202611011;
}

export function isDb202611011Active(record: Db202611011): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const dbRepository202611011 = {
  table: 'db_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
