// Zoolibots platform :: docs module
// perf(query): batch species lookups to remove N+1 reads
// build 2026-12-12 #5

import { z } from 'zod';

export const docsSchema202612125 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Docs202612125 = z.infer<typeof docsSchema202612125>;

export function createDocs202612125(input: Partial<Docs202612125>): Docs202612125 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-12T10:00:00.000Z',
    ...input,
  } as Docs202612125;
}

export function isDocs202612125Active(record: Docs202612125): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const docsRepository202612125 = {
  table: 'docs_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
