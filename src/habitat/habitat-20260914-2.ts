// Zoolibots platform :: habitat module
// docs(runbook): incident response for ingestion lag
// build 2026-09-14 #2

import { z } from 'zod';

export const habitatSchema202609142 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Habitat202609142 = z.infer<typeof habitatSchema202609142>;

export function createHabitat202609142(input: Partial<Habitat202609142>): Habitat202609142 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-14T10:00:00.000Z',
    ...input,
  } as Habitat202609142;
}

export function isHabitat202609142Active(record: Habitat202609142): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const habitatRepository202609142 = {
  table: 'habitat_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
