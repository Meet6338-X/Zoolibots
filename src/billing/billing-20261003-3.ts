// Zoolibots platform :: billing module
// fix(api): return 409 on duplicate collar assignment
// build 2026-10-03 #3

import { z } from 'zod';

export const billingSchema202610033 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Billing202610033 = z.infer<typeof billingSchema202610033>;

export function createBilling202610033(input: Partial<Billing202610033>): Billing202610033 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-03T10:00:00.000Z',
    ...input,
  } as Billing202610033;
}

export function isBilling202610033Active(record: Billing202610033): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const billingRepository202610033 = {
  table: 'billing_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
