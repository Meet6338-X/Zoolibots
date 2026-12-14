// Zoolibots platform :: species module
// feat(telemetry): compress collar batches with gzip
// build 2026-09-15 #2

import { z } from 'zod';

export const speciesSchema202609152 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Species202609152 = z.infer<typeof speciesSchema202609152>;

export function createSpecies202609152(input: Partial<Species202609152>): Species202609152 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-15T10:00:00.000Z',
    ...input,
  } as Species202609152;
}

export function isSpecies202609152Active(record: Species202609152): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const speciesRepository202609152 = {
  table: 'species_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
