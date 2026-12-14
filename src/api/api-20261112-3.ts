// Zoolibots platform :: api module
// feat(api): add animal registry pagination with cursor support
// build 2026-11-12 #3

import { z } from 'zod';

export const apiSchema202611123 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Api202611123 = z.infer<typeof apiSchema202611123>;

export function createApi202611123(input: Partial<Api202611123>): Api202611123 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-12T10:00:00.000Z',
    ...input,
  } as Api202611123;
}

export function isApi202611123Active(record: Api202611123): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const apiRepository202611123 = {
  table: 'api_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
