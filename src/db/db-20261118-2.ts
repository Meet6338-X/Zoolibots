// Zoolibots platform :: db module
// feat(billing): meter API usage per organization
// build 2026-11-18 #2

import { z } from 'zod';

export const dbSchema202611182 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Db202611182 = z.infer<typeof dbSchema202611182>;

export function createDb202611182(input: Partial<Db202611182>): Db202611182 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-18T10:00:00.000Z',
    ...input,
  } as Db202611182;
}

export function isDb202611182Active(record: Db202611182): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const dbRepository202611182 = {
  table: 'db_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
