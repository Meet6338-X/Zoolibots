// Zoolibots platform :: habitat module
// fix(reporting): correct timezone bucketing for daily rollups
// build 2026-10-09 #2

import { z } from 'zod';

export const habitatSchema202610092 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Habitat202610092 = z.infer<typeof habitatSchema202610092>;

export function createHabitat202610092(input: Partial<Habitat202610092>): Habitat202610092 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-09T10:00:00.000Z',
    ...input,
  } as Habitat202610092;
}

export function isHabitat202610092Active(record: Habitat202610092): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const habitatRepository202610092 = {
  table: 'habitat_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
