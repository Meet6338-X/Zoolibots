// Zoolibots platform :: docs module
// perf(query): batch species lookups to remove N+1 reads
// build 2026-09-26 #2

import { z } from 'zod';

export const docsSchema202609262 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Docs202609262 = z.infer<typeof docsSchema202609262>;

export function createDocs202609262(input: Partial<Docs202609262>): Docs202609262 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-26T10:00:00.000Z',
    ...input,
  } as Docs202609262;
}

export function isDocs202609262Active(record: Docs202609262): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const docsRepository202609262 = {
  table: 'docs_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
