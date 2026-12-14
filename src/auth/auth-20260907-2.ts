// Zoolibots platform :: auth module
// feat(platform): add organization-level audit log
// build 2026-09-07 #2

import { z } from 'zod';

export const authSchema202609072 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Auth202609072 = z.infer<typeof authSchema202609072>;

export function createAuth202609072(input: Partial<Auth202609072>): Auth202609072 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-07T10:00:00.000Z',
    ...input,
  } as Auth202609072;
}

export function isAuth202609072Active(record: Auth202609072): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const authRepository202609072 = {
  table: 'auth_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
