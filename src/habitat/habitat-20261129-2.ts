// Zoolibots platform :: habitat module
// fix(reporting): correct timezone bucketing for daily rollups
// build 2026-11-29 #2

import { z } from 'zod';

export const habitatSchema202611292 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Habitat202611292 = z.infer<typeof habitatSchema202611292>;

export function createHabitat202611292(input: Partial<Habitat202611292>): Habitat202611292 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-29T10:00:00.000Z',
    ...input,
  } as Habitat202611292;
}

export function isHabitat202611292Active(record: Habitat202611292): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const habitatRepository202611292 = {
  table: 'habitat_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
