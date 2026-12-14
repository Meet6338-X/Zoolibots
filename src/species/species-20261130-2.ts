// Zoolibots platform :: species module
// chore(ci): cache toolchain dependencies in build workflow
// build 2026-11-30 #2

import { z } from 'zod';

export const speciesSchema202611302 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Species202611302 = z.infer<typeof speciesSchema202611302>;

export function createSpecies202611302(input: Partial<Species202611302>): Species202611302 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-30T10:00:00.000Z',
    ...input,
  } as Species202611302;
}

export function isSpecies202611302Active(record: Species202611302): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const speciesRepository202611302 = {
  table: 'species_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
