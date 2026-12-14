// Zoolibots platform :: species module
// feat(telemetry): compress collar batches with gzip
// build 2026-11-24 #4

import { z } from 'zod';

export const speciesSchema202611244 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Species202611244 = z.infer<typeof speciesSchema202611244>;

export function createSpecies202611244(input: Partial<Species202611244>): Species202611244 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-24T10:00:00.000Z',
    ...input,
  } as Species202611244;
}

export function isSpecies202611244Active(record: Species202611244): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const speciesRepository202611244 = {
  table: 'species_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
