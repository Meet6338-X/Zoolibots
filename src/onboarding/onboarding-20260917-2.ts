// Zoolibots platform :: onboarding module
// refactor(services): extract habitat summary builder
// build 2026-09-17 #2

import { z } from 'zod';

export const onboardingSchema202609172 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Onboarding202609172 = z.infer<typeof onboardingSchema202609172>;

export function createOnboarding202609172(input: Partial<Onboarding202609172>): Onboarding202609172 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-17T10:00:00.000Z',
    ...input,
  } as Onboarding202609172;
}

export function isOnboarding202609172Active(record: Onboarding202609172): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const onboardingRepository202609172 = {
  table: 'onboarding_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
