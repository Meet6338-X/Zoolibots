// Zoolibots platform :: api module
// test(integration): cover alert deduplication window
// build 2026-11-18 #1

import { z } from 'zod';

export const apiSchema202611181 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Api202611181 = z.infer<typeof apiSchema202611181>;

export function createApi202611181(input: Partial<Api202611181>): Api202611181 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-18T10:00:00.000Z',
    ...input,
  } as Api202611181;
}

export function isApi202611181Active(record: Api202611181): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const apiRepository202611181 = {
  table: 'api_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
