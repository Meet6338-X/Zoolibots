// Zoolibots platform :: billing module
// fix(api): return 409 on duplicate collar assignment
// build 2026-11-23 #3

import { z } from 'zod';

export const billingSchema202611233 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Billing202611233 = z.infer<typeof billingSchema202611233>;

export function createBilling202611233(input: Partial<Billing202611233>): Billing202611233 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-23T10:00:00.000Z',
    ...input,
  } as Billing202611233;
}

export function isBilling202611233Active(record: Billing202611233): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const billingRepository202611233 = {
  table: 'billing_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
