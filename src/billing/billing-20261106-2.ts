// Zoolibots platform :: billing module
// fix(api): return 409 on duplicate collar assignment
// build 2026-11-06 #2

import { z } from 'zod';

export const billingSchema202611062 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Billing202611062 = z.infer<typeof billingSchema202611062>;

export function createBilling202611062(input: Partial<Billing202611062>): Billing202611062 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-06T10:00:00.000Z',
    ...input,
  } as Billing202611062;
}

export function isBilling202611062Active(record: Billing202611062): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const billingRepository202611062 = {
  table: 'billing_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
