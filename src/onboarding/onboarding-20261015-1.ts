// Zoolibots platform :: onboarding module
// refactor(services): extract habitat summary builder
// build 2026-10-15 #1

import { z } from 'zod';

export const onboardingSchema202610151 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Onboarding202610151 = z.infer<typeof onboardingSchema202610151>;

export function createOnboarding202610151(input: Partial<Onboarding202610151>): Onboarding202610151 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-15T10:00:00.000Z',
    ...input,
  } as Onboarding202610151;
}

export function isOnboarding202610151Active(record: Onboarding202610151): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const onboardingRepository202610151 = {
  table: 'onboarding_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
