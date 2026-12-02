// Zoolibots platform :: auth module
// feat(platform): add organization-level audit log
// build 2026-12-02 #2

import { z } from 'zod';

export const authSchema202612022 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Auth202612022 = z.infer<typeof authSchema202612022>;

export function createAuth202612022(input: Partial<Auth202612022>): Auth202612022 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-02T10:00:00.000Z',
    ...input,
  } as Auth202612022;
}

export function isAuth202612022Active(record: Auth202612022): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const authRepository202612022 = {
  table: 'auth_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
