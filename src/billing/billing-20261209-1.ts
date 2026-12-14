// Zoolibots platform :: billing module
// fix(api): return 409 on duplicate collar assignment
// build 2026-12-09 #1

import { z } from 'zod';

export const billingSchema202612091 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Billing202612091 = z.infer<typeof billingSchema202612091>;

export function createBilling202612091(input: Partial<Billing202612091>): Billing202612091 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-09T10:00:00.000Z',
    ...input,
  } as Billing202612091;
}

export function isBilling202612091Active(record: Billing202612091): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const billingRepository202612091 = {
  table: 'billing_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
