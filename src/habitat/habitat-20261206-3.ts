// Zoolibots platform :: habitat module
// fix(reporting): correct timezone bucketing for daily rollups
// build 2026-12-06 #3

import { z } from 'zod';

export const habitatSchema202612063 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Habitat202612063 = z.infer<typeof habitatSchema202612063>;

export function createHabitat202612063(input: Partial<Habitat202612063>): Habitat202612063 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-06T10:00:00.000Z',
    ...input,
  } as Habitat202612063;
}

export function isHabitat202612063Active(record: Habitat202612063): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const habitatRepository202612063 = {
  table: 'habitat_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
