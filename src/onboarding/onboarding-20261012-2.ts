// Zoolibots platform :: onboarding module
// feat(ui): add animal timeline view with species filters
// build 2026-10-12 #2

import { z } from 'zod';

export const onboardingSchema202610122 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Onboarding202610122 = z.infer<typeof onboardingSchema202610122>;

export function createOnboarding202610122(input: Partial<Onboarding202610122>): Onboarding202610122 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-12T10:00:00.000Z',
    ...input,
  } as Onboarding202610122;
}

export function isOnboarding202610122Active(record: Onboarding202610122): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const onboardingRepository202610122 = {
  table: 'onboarding_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
