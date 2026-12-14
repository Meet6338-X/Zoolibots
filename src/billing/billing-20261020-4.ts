// Zoolibots platform :: billing module
// fix(api): return 409 on duplicate collar assignment
// build 2026-10-20 #4

import { z } from 'zod';

export const billingSchema202610204 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Billing202610204 = z.infer<typeof billingSchema202610204>;

export function createBilling202610204(input: Partial<Billing202610204>): Billing202610204 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-20T10:00:00.000Z',
    ...input,
  } as Billing202610204;
}

export function isBilling202610204Active(record: Billing202610204): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const billingRepository202610204 = {
  table: 'billing_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
