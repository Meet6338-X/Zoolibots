// Zoolibots platform :: onboarding module
// feat(ui): add animal timeline view with species filters
// build 2026-09-14 #3

import { z } from 'zod';

export const onboardingSchema202609143 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Onboarding202609143 = z.infer<typeof onboardingSchema202609143>;

export function createOnboarding202609143(input: Partial<Onboarding202609143>): Onboarding202609143 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-14T10:00:00.000Z',
    ...input,
  } as Onboarding202609143;
}

export function isOnboarding202609143Active(record: Onboarding202609143): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const onboardingRepository202609143 = {
  table: 'onboarding_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
