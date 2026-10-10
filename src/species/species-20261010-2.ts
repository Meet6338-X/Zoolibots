// Zoolibots platform :: species module
// chore(ci): cache toolchain dependencies in build workflow
// build 2026-10-10 #2

import { z } from 'zod';

export const speciesSchema202610102 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Species202610102 = z.infer<typeof speciesSchema202610102>;

export function createSpecies202610102(input: Partial<Species202610102>): Species202610102 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-10T10:00:00.000Z',
    ...input,
  } as Species202610102;
}

export function isSpecies202610102Active(record: Species202610102): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const speciesRepository202610102 = {
  table: 'species_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
