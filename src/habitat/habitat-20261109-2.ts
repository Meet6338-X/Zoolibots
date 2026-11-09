// Zoolibots platform :: habitat module
// feat(sync): support offline queue replay on reconnect
// build 2026-11-09 #2

import { z } from 'zod';

export const habitatSchema202611092 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Habitat202611092 = z.infer<typeof habitatSchema202611092>;

export function createHabitat202611092(input: Partial<Habitat202611092>): Habitat202611092 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-09T10:00:00.000Z',
    ...input,
  } as Habitat202611092;
}

export function isHabitat202611092Active(record: Habitat202611092): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const habitatRepository202611092 = {
  table: 'habitat_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
