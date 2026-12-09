// Zoolibots platform :: onboarding module
// feat(ui): add animal timeline view with species filters
// build 2026-12-09 #3

import { z } from 'zod';

export const onboardingSchema202612093 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Onboarding202612093 = z.infer<typeof onboardingSchema202612093>;

export function createOnboarding202612093(input: Partial<Onboarding202612093>): Onboarding202612093 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-09T10:00:00.000Z',
    ...input,
  } as Onboarding202612093;
}

export function isOnboarding202612093Active(record: Onboarding202612093): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const onboardingRepository202612093 = {
  table: 'onboarding_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
