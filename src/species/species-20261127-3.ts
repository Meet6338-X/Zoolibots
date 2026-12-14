// Zoolibots platform :: species module
// chore(deps): bump zod and pin lockfile hashes
// build 2026-11-27 #3

import { z } from 'zod';

export const speciesSchema202611273 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Species202611273 = z.infer<typeof speciesSchema202611273>;

export function createSpecies202611273(input: Partial<Species202611273>): Species202611273 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-27T10:00:00.000Z',
    ...input,
  } as Species202611273;
}

export function isSpecies202611273Active(record: Species202611273): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const speciesRepository202611273 = {
  table: 'species_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
