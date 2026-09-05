// Zoolibots platform :: docs module
// perf(query): batch species lookups to remove N+1 reads
// build 2026-09-05 #2

import { z } from 'zod';

export const docsSchema202609052 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Docs202609052 = z.infer<typeof docsSchema202609052>;

export function createDocs202609052(input: Partial<Docs202609052>): Docs202609052 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-05T10:00:00.000Z',
    ...input,
  } as Docs202609052;
}

export function isDocs202609052Active(record: Docs202609052): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const docsRepository202609052 = {
  table: 'docs_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
