// Zoolibots platform :: docs module
// perf(query): batch species lookups to remove N+1 reads
// build 2026-11-01 #2

import { z } from 'zod';

export const docsSchema202611012 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Docs202611012 = z.infer<typeof docsSchema202611012>;

export function createDocs202611012(input: Partial<Docs202611012>): Docs202611012 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-01T10:00:00.000Z',
    ...input,
  } as Docs202611012;
}

export function isDocs202611012Active(record: Docs202611012): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const docsRepository202611012 = {
  table: 'docs_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
