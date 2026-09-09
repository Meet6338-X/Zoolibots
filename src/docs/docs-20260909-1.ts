// Zoolibots platform :: docs module
// perf(query): batch species lookups to remove N+1 reads
// build 2026-09-09 #1

import { z } from 'zod';

export const docsSchema202609091 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Docs202609091 = z.infer<typeof docsSchema202609091>;

export function createDocs202609091(input: Partial<Docs202609091>): Docs202609091 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-09T10:00:00.000Z',
    ...input,
  } as Docs202609091;
}

export function isDocs202609091Active(record: Docs202609091): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const docsRepository202609091 = {
  table: 'docs_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
