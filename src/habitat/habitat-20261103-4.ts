// Zoolibots platform :: habitat module
// fix(reporting): correct timezone bucketing for daily rollups
// build 2026-11-03 #4

import { z } from 'zod';

export const habitatSchema202611034 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Habitat202611034 = z.infer<typeof habitatSchema202611034>;

export function createHabitat202611034(input: Partial<Habitat202611034>): Habitat202611034 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-03T10:00:00.000Z',
    ...input,
  } as Habitat202611034;
}

export function isHabitat202611034Active(record: Habitat202611034): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const habitatRepository202611034 = {
  table: 'habitat_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
