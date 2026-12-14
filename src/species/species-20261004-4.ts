// Zoolibots platform :: species module
// feat(telemetry): compress collar batches with gzip
// build 2026-10-04 #4

import { z } from 'zod';

export const speciesSchema202610044 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Species202610044 = z.infer<typeof speciesSchema202610044>;

export function createSpecies202610044(input: Partial<Species202610044>): Species202610044 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-04T10:00:00.000Z',
    ...input,
  } as Species202610044;
}

export function isSpecies202610044Active(record: Species202610044): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const speciesRepository202610044 = {
  table: 'species_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
