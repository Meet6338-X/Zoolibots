// Zoolibots platform :: billing module
// fix(api): return 409 on duplicate collar assignment
// build 2026-10-29 #1

import { z } from 'zod';

export const billingSchema202610291 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Billing202610291 = z.infer<typeof billingSchema202610291>;

export function createBilling202610291(input: Partial<Billing202610291>): Billing202610291 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-29T10:00:00.000Z',
    ...input,
  } as Billing202610291;
}

export function isBilling202610291Active(record: Billing202610291): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const billingRepository202610291 = {
  table: 'billing_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
