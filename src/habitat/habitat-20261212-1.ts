// Zoolibots platform :: habitat module
// feat(sync): support offline queue replay on reconnect
// build 2026-12-12 #1

import { z } from 'zod';

export const habitatSchema202612121 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Habitat202612121 = z.infer<typeof habitatSchema202612121>;

export function createHabitat202612121(input: Partial<Habitat202612121>): Habitat202612121 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-12T10:00:00.000Z',
    ...input,
  } as Habitat202612121;
}

export function isHabitat202612121Active(record: Habitat202612121): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const habitatRepository202612121 = {
  table: 'habitat_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
