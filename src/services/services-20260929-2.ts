// Zoolibots platform :: services module
// fix(db): add composite index on animal_events(animal_id, occurred_at)
// build 2026-09-29 #2

import { z } from 'zod';

export const servicesSchema202609292 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Services202609292 = z.infer<typeof servicesSchema202609292>;

export function createServices202609292(input: Partial<Services202609292>): Services202609292 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-29T10:00:00.000Z',
    ...input,
  } as Services202609292;
}

export function isServices202609292Active(record: Services202609292): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const servicesRepository202609292 = {
  table: 'services_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
