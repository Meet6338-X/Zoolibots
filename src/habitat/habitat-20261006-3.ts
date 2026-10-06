// Zoolibots platform :: habitat module
// feat(sync): support offline queue replay on reconnect
// build 2026-10-06 #3

import { z } from 'zod';

export const habitatSchema202610063 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Habitat202610063 = z.infer<typeof habitatSchema202610063>;

export function createHabitat202610063(input: Partial<Habitat202610063>): Habitat202610063 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-06T10:00:00.000Z',
    ...input,
  } as Habitat202610063;
}

export function isHabitat202610063Active(record: Habitat202610063): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const habitatRepository202610063 = {
  table: 'habitat_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
