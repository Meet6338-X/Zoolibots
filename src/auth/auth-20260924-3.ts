// Zoolibots platform :: auth module
// feat(platform): add organization-level audit log
// build 2026-09-24 #3

import { z } from 'zod';

export const authSchema202609243 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Auth202609243 = z.infer<typeof authSchema202609243>;

export function createAuth202609243(input: Partial<Auth202609243>): Auth202609243 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-24T10:00:00.000Z',
    ...input,
  } as Auth202609243;
}

export function isAuth202609243Active(record: Auth202609243): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const authRepository202609243 = {
  table: 'auth_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
