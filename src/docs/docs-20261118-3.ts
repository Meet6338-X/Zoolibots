// Zoolibots platform :: docs module
// perf(query): batch species lookups to remove N+1 reads
// build 2026-11-18 #3

import { z } from 'zod';

export const docsSchema202611183 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Docs202611183 = z.infer<typeof docsSchema202611183>;

export function createDocs202611183(input: Partial<Docs202611183>): Docs202611183 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-18T10:00:00.000Z',
    ...input,
  } as Docs202611183;
}

export function isDocs202611183Active(record: Docs202611183): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const docsRepository202611183 = {
  table: 'docs_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
