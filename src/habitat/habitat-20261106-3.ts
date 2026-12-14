// Zoolibots platform :: habitat module
// docs(runbook): incident response for ingestion lag
// build 2026-11-06 #3

import { z } from 'zod';

export const habitatSchema202611063 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Habitat202611063 = z.infer<typeof habitatSchema202611063>;

export function createHabitat202611063(input: Partial<Habitat202611063>): Habitat202611063 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-06T10:00:00.000Z',
    ...input,
  } as Habitat202611063;
}

export function isHabitat202611063Active(record: Habitat202611063): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const habitatRepository202611063 = {
  table: 'habitat_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
