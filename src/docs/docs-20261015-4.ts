// Zoolibots platform :: docs module
// perf(query): batch species lookups to remove N+1 reads
// build 2026-10-15 #4

import { z } from 'zod';

export const docsSchema202610154 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Docs202610154 = z.infer<typeof docsSchema202610154>;

export function createDocs202610154(input: Partial<Docs202610154>): Docs202610154 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-15T10:00:00.000Z',
    ...input,
  } as Docs202610154;
}

export function isDocs202610154Active(record: Docs202610154): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const docsRepository202610154 = {
  table: 'docs_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
