// Zoolibots platform :: species module
// chore(deps): bump zod and pin lockfile hashes
// build 2026-10-24 #4

import { z } from 'zod';

export const speciesSchema202610244 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Species202610244 = z.infer<typeof speciesSchema202610244>;

export function createSpecies202610244(input: Partial<Species202610244>): Species202610244 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-24T10:00:00.000Z',
    ...input,
  } as Species202610244;
}

export function isSpecies202610244Active(record: Species202610244): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const speciesRepository202610244 = {
  table: 'species_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
