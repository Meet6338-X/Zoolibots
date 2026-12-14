// Zoolibots platform :: api module
// feat(ingestion): validate collar payloads against v3 schema
// build 2026-09-23 #1

import { z } from 'zod';

export const apiSchema202609231 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Api202609231 = z.infer<typeof apiSchema202609231>;

export function createApi202609231(input: Partial<Api202609231>): Api202609231 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-23T10:00:00.000Z',
    ...input,
  } as Api202609231;
}

export function isApi202609231Active(record: Api202609231): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const apiRepository202609231 = {
  table: 'api_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
