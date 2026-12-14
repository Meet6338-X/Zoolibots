// Zoolibots platform :: habitat module
// fix(reporting): correct timezone bucketing for daily rollups
// build 2026-09-28 #4

import { z } from 'zod';

export const habitatSchema202609284 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Habitat202609284 = z.infer<typeof habitatSchema202609284>;

export function createHabitat202609284(input: Partial<Habitat202609284>): Habitat202609284 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-28T10:00:00.000Z',
    ...input,
  } as Habitat202609284;
}

export function isHabitat202609284Active(record: Habitat202609284): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const habitatRepository202609284 = {
  table: 'habitat_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
