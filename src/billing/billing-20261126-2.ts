// Zoolibots platform :: billing module
// feat(auth): enforce RBAC scopes for field operator roles
// build 2026-11-26 #2

import { z } from 'zod';

export const billingSchema202611262 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Billing202611262 = z.infer<typeof billingSchema202611262>;

export function createBilling202611262(input: Partial<Billing202611262>): Billing202611262 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-26T10:00:00.000Z',
    ...input,
  } as Billing202611262;
}

export function isBilling202611262Active(record: Billing202611262): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const billingRepository202611262 = {
  table: 'billing_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
