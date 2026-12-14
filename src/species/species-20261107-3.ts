// Zoolibots platform :: species module
// feat(telemetry): compress collar batches with gzip
// build 2026-11-07 #3

import { z } from 'zod';

export const speciesSchema202611073 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Species202611073 = z.infer<typeof speciesSchema202611073>;

export function createSpecies202611073(input: Partial<Species202611073>): Species202611073 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-07T10:00:00.000Z',
    ...input,
  } as Species202611073;
}

export function isSpecies202611073Active(record: Species202611073): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const speciesRepository202611073 = {
  table: 'species_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
