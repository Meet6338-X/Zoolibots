// Zoolibots platform :: species module
// chore(deps): bump zod and pin lockfile hashes
// build 2026-11-10 #2

import { z } from 'zod';

export const speciesSchema202611102 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Species202611102 = z.infer<typeof speciesSchema202611102>;

export function createSpecies202611102(input: Partial<Species202611102>): Species202611102 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-10T10:00:00.000Z',
    ...input,
  } as Species202611102;
}

export function isSpecies202611102Active(record: Species202611102): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const speciesRepository202611102 = {
  table: 'species_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
