// Zoolibots platform :: onboarding module
// feat(ui): add animal timeline view with species filters
// build 2026-11-15 #1

import { z } from 'zod';

export const onboardingSchema202611151 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Onboarding202611151 = z.infer<typeof onboardingSchema202611151>;

export function createOnboarding202611151(input: Partial<Onboarding202611151>): Onboarding202611151 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-15T10:00:00.000Z',
    ...input,
  } as Onboarding202611151;
}

export function isOnboarding202611151Active(record: Onboarding202611151): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const onboardingRepository202611151 = {
  table: 'onboarding_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
