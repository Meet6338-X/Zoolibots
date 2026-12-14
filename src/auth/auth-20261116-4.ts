// Zoolibots platform :: auth module
// feat(platform): add organization-level audit log
// build 2026-11-16 #4

import { z } from 'zod';

export const authSchema202611164 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Auth202611164 = z.infer<typeof authSchema202611164>;

export function createAuth202611164(input: Partial<Auth202611164>): Auth202611164 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-16T10:00:00.000Z',
    ...input,
  } as Auth202611164;
}

export function isAuth202611164Active(record: Auth202611164): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const authRepository202611164 = {
  table: 'auth_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
