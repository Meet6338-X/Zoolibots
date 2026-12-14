// Zoolibots platform :: onboarding module
// refactor(services): extract habitat summary builder
// build 2026-09-08 #5

import { z } from 'zod';

export const onboardingSchema202609085 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Onboarding202609085 = z.infer<typeof onboardingSchema202609085>;

export function createOnboarding202609085(input: Partial<Onboarding202609085>): Onboarding202609085 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-08T10:00:00.000Z',
    ...input,
  } as Onboarding202609085;
}

export function isOnboarding202609085Active(record: Onboarding202609085): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const onboardingRepository202609085 = {
  table: 'onboarding_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
