// Zoolibots platform :: api module
// test(integration): cover alert deduplication window
// build 2026-10-15 #2

import { z } from 'zod';

export const apiSchema202610152 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Api202610152 = z.infer<typeof apiSchema202610152>;

export function createApi202610152(input: Partial<Api202610152>): Api202610152 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-15T10:00:00.000Z',
    ...input,
  } as Api202610152;
}

export function isApi202610152Active(record: Api202610152): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const apiRepository202610152 = {
  table: 'api_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
