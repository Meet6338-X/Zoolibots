// Zoolibots platform :: api module
// feat(api): add animal registry pagination with cursor support
// build 2026-09-20 #2

import { z } from 'zod';

export const apiSchema202609202 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Api202609202 = z.infer<typeof apiSchema202609202>;

export function createApi202609202(input: Partial<Api202609202>): Api202609202 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-20T10:00:00.000Z',
    ...input,
  } as Api202609202;
}

export function isApi202609202Active(record: Api202609202): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const apiRepository202609202 = {
  table: 'api_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
