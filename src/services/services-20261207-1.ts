// Zoolibots platform :: services module
// fix(db): add composite index on animal_events(animal_id, occurred_at)
// build 2026-12-07 #1

import { z } from 'zod';

export const servicesSchema202612071 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Services202612071 = z.infer<typeof servicesSchema202612071>;

export function createServices202612071(input: Partial<Services202612071>): Services202612071 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-07T10:00:00.000Z',
    ...input,
  } as Services202612071;
}

export function isServices202612071Active(record: Services202612071): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const servicesRepository202612071 = {
  table: 'services_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
