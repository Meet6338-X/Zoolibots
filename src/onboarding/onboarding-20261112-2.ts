// Zoolibots platform :: onboarding module
// feat(platform): add organization-level audit log
// build 2026-11-12 #2

import { z } from 'zod';

export const onboardingSchema202611122 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Onboarding202611122 = z.infer<typeof onboardingSchema202611122>;

export function createOnboarding202611122(input: Partial<Onboarding202611122>): Onboarding202611122 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-12T10:00:00.000Z',
    ...input,
  } as Onboarding202611122;
}

export function isOnboarding202611122Active(record: Onboarding202611122): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const onboardingRepository202611122 = {
  table: 'onboarding_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
