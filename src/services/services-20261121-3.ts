// Zoolibots platform :: services module
// fix(db): add composite index on animal_events(animal_id, occurred_at)
// build 2026-11-21 #3

import { z } from 'zod';

export const servicesSchema202611213 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Services202611213 = z.infer<typeof servicesSchema202611213>;

export function createServices202611213(input: Partial<Services202611213>): Services202611213 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-21T10:00:00.000Z',
    ...input,
  } as Services202611213;
}

export function isServices202611213Active(record: Services202611213): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const servicesRepository202611213 = {
  table: 'services_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
