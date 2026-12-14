// Zoolibots platform :: onboarding module
// refactor(services): extract habitat summary builder
// build 2026-10-06 #4

import { z } from 'zod';

export const onboardingSchema202610064 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Onboarding202610064 = z.infer<typeof onboardingSchema202610064>;

export function createOnboarding202610064(input: Partial<Onboarding202610064>): Onboarding202610064 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-06T10:00:00.000Z',
    ...input,
  } as Onboarding202610064;
}

export function isOnboarding202610064Active(record: Onboarding202610064): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const onboardingRepository202610064 = {
  table: 'onboarding_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
