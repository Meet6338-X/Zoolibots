// Zoolibots platform :: habitat module
// fix(reporting): correct timezone bucketing for daily rollups
// build 2026-10-26 #3

import { z } from 'zod';

export const habitatSchema202610263 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Habitat202610263 = z.infer<typeof habitatSchema202610263>;

export function createHabitat202610263(input: Partial<Habitat202610263>): Habitat202610263 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-26T10:00:00.000Z',
    ...input,
  } as Habitat202610263;
}

export function isHabitat202610263Active(record: Habitat202610263): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const habitatRepository202610263 = {
  table: 'habitat_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
