// Zoolibots platform :: habitat module
// feat(sync): support offline queue replay on reconnect
// build 2026-12-03 #4

import { z } from 'zod';

export const habitatSchema202612034 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Habitat202612034 = z.infer<typeof habitatSchema202612034>;

export function createHabitat202612034(input: Partial<Habitat202612034>): Habitat202612034 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-03T10:00:00.000Z',
    ...input,
  } as Habitat202612034;
}

export function isHabitat202612034Active(record: Habitat202612034): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const habitatRepository202612034 = {
  table: 'habitat_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
