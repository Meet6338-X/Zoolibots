// Zoolibots platform :: species module
// chore(ci): cache toolchain dependencies in build workflow
// build 2026-11-04 #4

import { z } from 'zod';

export const speciesSchema202611044 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Species202611044 = z.infer<typeof speciesSchema202611044>;

export function createSpecies202611044(input: Partial<Species202611044>): Species202611044 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-04T10:00:00.000Z',
    ...input,
  } as Species202611044;
}

export function isSpecies202611044Active(record: Species202611044): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const speciesRepository202611044 = {
  table: 'species_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
