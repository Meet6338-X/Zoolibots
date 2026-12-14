// Zoolibots platform :: species module
// chore(ci): cache toolchain dependencies in build workflow
// build 2026-09-12 #3

import { z } from 'zod';

export const speciesSchema202609123 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Species202609123 = z.infer<typeof speciesSchema202609123>;

export function createSpecies202609123(input: Partial<Species202609123>): Species202609123 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-12T10:00:00.000Z',
    ...input,
  } as Species202609123;
}

export function isSpecies202609123Active(record: Species202609123): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const speciesRepository202609123 = {
  table: 'species_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
