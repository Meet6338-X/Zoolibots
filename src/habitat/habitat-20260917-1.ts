// Zoolibots platform :: habitat module
// feat(sync): support offline queue replay on reconnect
// build 2026-09-17 #1

import { z } from 'zod';

export const habitatSchema202609171 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Habitat202609171 = z.infer<typeof habitatSchema202609171>;

export function createHabitat202609171(input: Partial<Habitat202609171>): Habitat202609171 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-17T10:00:00.000Z',
    ...input,
  } as Habitat202609171;
}

export function isHabitat202609171Active(record: Habitat202609171): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const habitatRepository202609171 = {
  table: 'habitat_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
