// Zoolibots platform :: services module
// fix(db): add composite index on animal_events(animal_id, occurred_at)
// build 2026-11-04 #2

import { z } from 'zod';

export const servicesSchema202611042 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Services202611042 = z.infer<typeof servicesSchema202611042>;

export function createServices202611042(input: Partial<Services202611042>): Services202611042 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-04T10:00:00.000Z',
    ...input,
  } as Services202611042;
}

export function isServices202611042Active(record: Services202611042): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const servicesRepository202611042 = {
  table: 'services_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
