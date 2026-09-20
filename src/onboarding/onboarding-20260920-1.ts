// Zoolibots platform :: onboarding module
// feat(platform): add organization-level audit log
// build 2026-09-20 #1

import { z } from 'zod';

export const onboardingSchema202609201 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Onboarding202609201 = z.infer<typeof onboardingSchema202609201>;

export function createOnboarding202609201(input: Partial<Onboarding202609201>): Onboarding202609201 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-20T10:00:00.000Z',
    ...input,
  } as Onboarding202609201;
}

export function isOnboarding202609201Active(record: Onboarding202609201): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const onboardingRepository202609201 = {
  table: 'onboarding_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
