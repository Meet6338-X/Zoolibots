// Zoolibots platform :: services module
// fix(db): add composite index on animal_events(animal_id, occurred_at)
// build 2026-10-01 #3

import { z } from 'zod';

export const servicesSchema202610013 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Services202610013 = z.infer<typeof servicesSchema202610013>;

export function createServices202610013(input: Partial<Services202610013>): Services202610013 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-01T10:00:00.000Z',
    ...input,
  } as Services202610013;
}

export function isServices202610013Active(record: Services202610013): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const servicesRepository202610013 = {
  table: 'services_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
