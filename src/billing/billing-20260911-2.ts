// Zoolibots platform :: billing module
// feat(species): version taxonomy tables with provenance
// build 2026-09-11 #2

import { z } from 'zod';

export const billingSchema202609112 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Billing202609112 = z.infer<typeof billingSchema202609112>;

export function createBilling202609112(input: Partial<Billing202609112>): Billing202609112 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-11T10:00:00.000Z',
    ...input,
  } as Billing202609112;
}

export function isBilling202609112Active(record: Billing202609112): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const billingRepository202609112 = {
  table: 'billing_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
