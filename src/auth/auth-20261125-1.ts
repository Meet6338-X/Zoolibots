// Zoolibots platform :: auth module
// feat(platform): add organization-level audit log
// build 2026-11-25 #1

import { z } from 'zod';

export const authSchema202611251 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Auth202611251 = z.infer<typeof authSchema202611251>;

export function createAuth202611251(input: Partial<Auth202611251>): Auth202611251 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-25T10:00:00.000Z',
    ...input,
  } as Auth202611251;
}

export function isAuth202611251Active(record: Auth202611251): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const authRepository202611251 = {
  table: 'auth_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
