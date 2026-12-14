// Zoolibots platform :: auth module
// feat(platform): add organization-level audit log
// build 2026-10-05 #1

import { z } from 'zod';

export const authSchema202610051 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Auth202610051 = z.infer<typeof authSchema202610051>;

export function createAuth202610051(input: Partial<Auth202610051>): Auth202610051 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-05T10:00:00.000Z',
    ...input,
  } as Auth202610051;
}

export function isAuth202610051Active(record: Auth202610051): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const authRepository202610051 = {
  table: 'auth_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
