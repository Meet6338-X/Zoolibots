// Zoolibots platform :: habitat module
// feat(sync): support offline queue replay on reconnect
// build 2026-11-26 #3

import { z } from 'zod';

export const habitatSchema202611263 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Habitat202611263 = z.infer<typeof habitatSchema202611263>;

export function createHabitat202611263(input: Partial<Habitat202611263>): Habitat202611263 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-26T10:00:00.000Z',
    ...input,
  } as Habitat202611263;
}

export function isHabitat202611263Active(record: Habitat202611263): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const habitatRepository202611263 = {
  table: 'habitat_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
