// Zoolibots platform :: species module
// chore(ci): cache toolchain dependencies in build workflow
// build 2026-09-29 #4

import { z } from 'zod';

export const speciesSchema202609294 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Species202609294 = z.infer<typeof speciesSchema202609294>;

export function createSpecies202609294(input: Partial<Species202609294>): Species202609294 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-29T10:00:00.000Z',
    ...input,
  } as Species202609294;
}

export function isSpecies202609294Active(record: Species202609294): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const speciesRepository202609294 = {
  table: 'species_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
