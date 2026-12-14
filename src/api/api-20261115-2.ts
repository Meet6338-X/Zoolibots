// Zoolibots platform :: api module
// feat(ingestion): validate collar payloads against v3 schema
// build 2026-11-15 #2

import { z } from 'zod';

export const apiSchema202611152 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Api202611152 = z.infer<typeof apiSchema202611152>;

export function createApi202611152(input: Partial<Api202611152>): Api202611152 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-15T10:00:00.000Z',
    ...input,
  } as Api202611152;
}

export function isApi202611152Active(record: Api202611152): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const apiRepository202611152 = {
  table: 'api_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
