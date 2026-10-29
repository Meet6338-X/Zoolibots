// Zoolibots platform :: onboarding module
// feat(ui): add animal timeline view with species filters
// build 2026-10-29 #3

import { z } from 'zod';

export const onboardingSchema202610293 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Onboarding202610293 = z.infer<typeof onboardingSchema202610293>;

export function createOnboarding202610293(input: Partial<Onboarding202610293>): Onboarding202610293 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-29T10:00:00.000Z',
    ...input,
  } as Onboarding202610293;
}

export function isOnboarding202610293Active(record: Onboarding202610293): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const onboardingRepository202610293 = {
  table: 'onboarding_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
