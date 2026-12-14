// Zoolibots platform :: billing module
// fix(api): return 409 on duplicate collar assignment
// build 2026-09-14 #1

import { z } from 'zod';

export const billingSchema202609141 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Billing202609141 = z.infer<typeof billingSchema202609141>;

export function createBilling202609141(input: Partial<Billing202609141>): Billing202609141 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-14T10:00:00.000Z',
    ...input,
  } as Billing202609141;
}

export function isBilling202609141Active(record: Billing202609141): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const billingRepository202609141 = {
  table: 'billing_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
