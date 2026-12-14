// Zoolibots platform :: species module
// chore(deps): bump zod and pin lockfile hashes
// build 2026-09-18 #1

import { z } from 'zod';

export const speciesSchema202609181 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Species202609181 = z.infer<typeof speciesSchema202609181>;

export function createSpecies202609181(input: Partial<Species202609181>): Species202609181 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-18T10:00:00.000Z',
    ...input,
  } as Species202609181;
}

export function isSpecies202609181Active(record: Species202609181): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const speciesRepository202609181 = {
  table: 'species_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
