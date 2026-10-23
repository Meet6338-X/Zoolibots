// Zoolibots platform :: habitat module
// feat(sync): support offline queue replay on reconnect
// build 2026-10-23 #4

import { z } from 'zod';

export const habitatSchema202610234 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Habitat202610234 = z.infer<typeof habitatSchema202610234>;

export function createHabitat202610234(input: Partial<Habitat202610234>): Habitat202610234 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-23T10:00:00.000Z',
    ...input,
  } as Habitat202610234;
}

export function isHabitat202610234Active(record: Habitat202610234): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const habitatRepository202610234 = {
  table: 'habitat_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
