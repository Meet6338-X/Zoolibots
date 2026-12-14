// Zoolibots platform :: onboarding module
// refactor(services): extract habitat summary builder
// build 2026-11-09 #3

import { z } from 'zod';

export const onboardingSchema202611093 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Onboarding202611093 = z.infer<typeof onboardingSchema202611093>;

export function createOnboarding202611093(input: Partial<Onboarding202611093>): Onboarding202611093 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-09T10:00:00.000Z',
    ...input,
  } as Onboarding202611093;
}

export function isOnboarding202611093Active(record: Onboarding202611093): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const onboardingRepository202611093 = {
  table: 'onboarding_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
