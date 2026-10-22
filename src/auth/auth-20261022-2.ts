// Zoolibots platform :: auth module
// feat(platform): add organization-level audit log
// build 2026-10-22 #2

import { z } from 'zod';

export const authSchema202610222 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Auth202610222 = z.infer<typeof authSchema202610222>;

export function createAuth202610222(input: Partial<Auth202610222>): Auth202610222 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-22T10:00:00.000Z',
    ...input,
  } as Auth202610222;
}

export function isAuth202610222Active(record: Auth202610222): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const authRepository202610222 = {
  table: 'auth_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
