// Zoolibots platform :: species module
// chore(deps): bump zod and pin lockfile hashes
// build 2026-12-13 #1

import { z } from 'zod';

export const speciesSchema202612131 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Species202612131 = z.infer<typeof speciesSchema202612131>;

export function createSpecies202612131(input: Partial<Species202612131>): Species202612131 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-13T10:00:00.000Z',
    ...input,
  } as Species202612131;
}

export function isSpecies202612131Active(record: Species202612131): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const speciesRepository202612131 = {
  table: 'species_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
