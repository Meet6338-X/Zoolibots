// Zoolibots platform :: species module
// feat(telemetry): compress collar batches with gzip
// build 2026-12-10 #2

import { z } from 'zod';

export const speciesSchema202612102 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Species202612102 = z.infer<typeof speciesSchema202612102>;

export function createSpecies202612102(input: Partial<Species202612102>): Species202612102 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-10T10:00:00.000Z',
    ...input,
  } as Species202612102;
}

export function isSpecies202612102Active(record: Species202612102): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const speciesRepository202612102 = {
  table: 'species_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
