// Zoolibots platform :: api module
// feat(ingestion): validate collar payloads against v3 schema
// build 2026-10-12 #3

import { z } from 'zod';

export const apiSchema202610123 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Api202610123 = z.infer<typeof apiSchema202610123>;

export function createApi202610123(input: Partial<Api202610123>): Api202610123 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-12T10:00:00.000Z',
    ...input,
  } as Api202610123;
}

export function isApi202610123Active(record: Api202610123): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const apiRepository202610123 = {
  table: 'api_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
