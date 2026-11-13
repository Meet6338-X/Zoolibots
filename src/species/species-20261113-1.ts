// Zoolibots platform :: species module
// chore(ci): cache toolchain dependencies in build workflow
// build 2026-11-13 #1

import { z } from 'zod';

export const speciesSchema202611131 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Species202611131 = z.infer<typeof speciesSchema202611131>;

export function createSpecies202611131(input: Partial<Species202611131>): Species202611131 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-13T10:00:00.000Z',
    ...input,
  } as Species202611131;
}

export function isSpecies202611131Active(record: Species202611131): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const speciesRepository202611131 = {
  table: 'species_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
