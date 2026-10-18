// Zoolibots platform :: api module
// feat(api): add animal registry pagination with cursor support
// build 2026-10-18 #1

import { z } from 'zod';

export const apiSchema202610181 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Api202610181 = z.infer<typeof apiSchema202610181>;

export function createApi202610181(input: Partial<Api202610181>): Api202610181 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-18T10:00:00.000Z',
    ...input,
  } as Api202610181;
}

export function isApi202610181Active(record: Api202610181): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const apiRepository202610181 = {
  table: 'api_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
