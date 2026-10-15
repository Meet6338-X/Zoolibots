// Zoolibots platform :: db module
// feat(billing): meter API usage per organization
// build 2026-10-15 #3

import { z } from 'zod';

export const dbSchema202610153 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Db202610153 = z.infer<typeof dbSchema202610153>;

export function createDb202610153(input: Partial<Db202610153>): Db202610153 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-15T10:00:00.000Z',
    ...input,
  } as Db202610153;
}

export function isDb202610153Active(record: Db202610153): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const dbRepository202610153 = {
  table: 'db_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
