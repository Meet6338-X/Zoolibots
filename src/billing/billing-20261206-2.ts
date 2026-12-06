// Zoolibots platform :: billing module
// feat(species): version taxonomy tables with provenance
// build 2026-12-06 #2

import { z } from 'zod';

export const billingSchema202612062 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Billing202612062 = z.infer<typeof billingSchema202612062>;

export function createBilling202612062(input: Partial<Billing202612062>): Billing202612062 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-06T10:00:00.000Z',
    ...input,
  } as Billing202612062;
}

export function isBilling202612062Active(record: Billing202612062): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const billingRepository202612062 = {
  table: 'billing_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
