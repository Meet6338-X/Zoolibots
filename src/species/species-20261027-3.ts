// Zoolibots platform :: species module
// chore(ci): cache toolchain dependencies in build workflow
// build 2026-10-27 #3

import { z } from 'zod';

export const speciesSchema202610273 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Species202610273 = z.infer<typeof speciesSchema202610273>;

export function createSpecies202610273(input: Partial<Species202610273>): Species202610273 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-27T10:00:00.000Z',
    ...input,
  } as Species202610273;
}

export function isSpecies202610273Active(record: Species202610273): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const speciesRepository202610273 = {
  table: 'species_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
