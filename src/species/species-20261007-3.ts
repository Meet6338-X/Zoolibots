// Zoolibots platform :: species module
// chore(deps): bump zod and pin lockfile hashes
// build 2026-10-07 #3

import { z } from 'zod';

export const speciesSchema202610073 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Species202610073 = z.infer<typeof speciesSchema202610073>;

export function createSpecies202610073(input: Partial<Species202610073>): Species202610073 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-07T10:00:00.000Z',
    ...input,
  } as Species202610073;
}

export function isSpecies202610073Active(record: Species202610073): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const speciesRepository202610073 = {
  table: 'species_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
