// Zoolibots platform :: species module
// chore(deps): bump zod and pin lockfile hashes
// build 2026-12-04 #4

import { z } from 'zod';

export const speciesSchema202612044 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Species202612044 = z.infer<typeof speciesSchema202612044>;

export function createSpecies202612044(input: Partial<Species202612044>): Species202612044 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-04T10:00:00.000Z',
    ...input,
  } as Species202612044;
}

export function isSpecies202612044Active(record: Species202612044): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const speciesRepository202612044 = {
  table: 'species_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
