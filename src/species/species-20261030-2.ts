// Zoolibots platform :: species module
// feat(telemetry): compress collar batches with gzip
// build 2026-10-30 #2

import { z } from 'zod';

export const speciesSchema202610302 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Species202610302 = z.infer<typeof speciesSchema202610302>;

export function createSpecies202610302(input: Partial<Species202610302>): Species202610302 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-30T10:00:00.000Z',
    ...input,
  } as Species202610302;
}

export function isSpecies202610302Active(record: Species202610302): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const speciesRepository202610302 = {
  table: 'species_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
