// Zoolibots platform :: habitat module
// fix(reporting): correct timezone bucketing for daily rollups
// build 2026-09-11 #3

import { z } from 'zod';

export const habitatSchema202609113 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Habitat202609113 = z.infer<typeof habitatSchema202609113>;

export function createHabitat202609113(input: Partial<Habitat202609113>): Habitat202609113 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-11T10:00:00.000Z',
    ...input,
  } as Habitat202609113;
}

export function isHabitat202609113Active(record: Habitat202609113): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const habitatRepository202609113 = {
  table: 'habitat_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
