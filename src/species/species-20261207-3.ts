// Zoolibots platform :: species module
// chore(ci): cache toolchain dependencies in build workflow
// build 2026-12-07 #3

import { z } from 'zod';

export const speciesSchema202612073 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Species202612073 = z.infer<typeof speciesSchema202612073>;

export function createSpecies202612073(input: Partial<Species202612073>): Species202612073 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-07T10:00:00.000Z',
    ...input,
  } as Species202612073;
}

export function isSpecies202612073Active(record: Species202612073): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const speciesRepository202612073 = {
  table: 'species_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
