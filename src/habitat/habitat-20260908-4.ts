// Zoolibots platform :: habitat module
// feat(sync): support offline queue replay on reconnect
// build 2026-09-08 #4

import { z } from 'zod';

export const habitatSchema202609084 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Habitat202609084 = z.infer<typeof habitatSchema202609084>;

export function createHabitat202609084(input: Partial<Habitat202609084>): Habitat202609084 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-08T10:00:00.000Z',
    ...input,
  } as Habitat202609084;
}

export function isHabitat202609084Active(record: Habitat202609084): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const habitatRepository202609084 = {
  table: 'habitat_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
