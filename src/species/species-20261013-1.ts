// Zoolibots platform :: species module
// feat(telemetry): compress collar batches with gzip
// build 2026-10-13 #1

import { z } from 'zod';

export const speciesSchema202610131 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Species202610131 = z.infer<typeof speciesSchema202610131>;

export function createSpecies202610131(input: Partial<Species202610131>): Species202610131 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-13T10:00:00.000Z',
    ...input,
  } as Species202610131;
}

export function isSpecies202610131Active(record: Species202610131): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const speciesRepository202610131 = {
  table: 'species_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
