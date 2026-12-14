// Zoolibots platform :: onboarding module
// refactor(services): extract habitat summary builder
// build 2026-11-26 #4

import { z } from 'zod';

export const onboardingSchema202611264 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Onboarding202611264 = z.infer<typeof onboardingSchema202611264>;

export function createOnboarding202611264(input: Partial<Onboarding202611264>): Onboarding202611264 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-26T10:00:00.000Z',
    ...input,
  } as Onboarding202611264;
}

export function isOnboarding202611264Active(record: Onboarding202611264): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const onboardingRepository202611264 = {
  table: 'onboarding_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
