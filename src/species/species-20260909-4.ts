// Zoolibots platform :: species module
// chore(deps): bump zod and pin lockfile hashes
// build 2026-09-09 #4

import { z } from 'zod';

export const speciesSchema202609094 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Species202609094 = z.infer<typeof speciesSchema202609094>;

export function createSpecies202609094(input: Partial<Species202609094>): Species202609094 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-09T10:00:00.000Z',
    ...input,
  } as Species202609094;
}

export function isSpecies202609094Active(record: Species202609094): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const speciesRepository202609094 = {
  table: 'species_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
