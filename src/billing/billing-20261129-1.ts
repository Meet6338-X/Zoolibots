// Zoolibots platform :: billing module
// feat(species): version taxonomy tables with provenance
// build 2026-11-29 #1

import { z } from 'zod';

export const billingSchema202611291 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Billing202611291 = z.infer<typeof billingSchema202611291>;

export function createBilling202611291(input: Partial<Billing202611291>): Billing202611291 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-29T10:00:00.000Z',
    ...input,
  } as Billing202611291;
}

export function isBilling202611291Active(record: Billing202611291): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const billingRepository202611291 = {
  table: 'billing_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
