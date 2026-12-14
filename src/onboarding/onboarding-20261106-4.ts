// Zoolibots platform :: onboarding module
// feat(ui): add animal timeline view with species filters
// build 2026-11-06 #4

import { z } from 'zod';

export const onboardingSchema202611064 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Onboarding202611064 = z.infer<typeof onboardingSchema202611064>;

export function createOnboarding202611064(input: Partial<Onboarding202611064>): Onboarding202611064 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-06T10:00:00.000Z',
    ...input,
  } as Onboarding202611064;
}

export function isOnboarding202611064Active(record: Onboarding202611064): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const onboardingRepository202611064 = {
  table: 'onboarding_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
