// Zoolibots platform :: habitat module
// fix(reporting): correct timezone bucketing for daily rollups
// build 2026-11-12 #1

import { z } from 'zod';

export const habitatSchema202611121 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Habitat202611121 = z.infer<typeof habitatSchema202611121>;

export function createHabitat202611121(input: Partial<Habitat202611121>): Habitat202611121 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-12T10:00:00.000Z',
    ...input,
  } as Habitat202611121;
}

export function isHabitat202611121Active(record: Habitat202611121): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const habitatRepository202611121 = {
  table: 'habitat_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
