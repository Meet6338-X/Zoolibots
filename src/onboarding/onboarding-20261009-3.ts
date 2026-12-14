// Zoolibots platform :: onboarding module
// feat(platform): add organization-level audit log
// build 2026-10-09 #3

import { z } from 'zod';

export const onboardingSchema202610093 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Onboarding202610093 = z.infer<typeof onboardingSchema202610093>;

export function createOnboarding202610093(input: Partial<Onboarding202610093>): Onboarding202610093 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-09T10:00:00.000Z',
    ...input,
  } as Onboarding202610093;
}

export function isOnboarding202610093Active(record: Onboarding202610093): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const onboardingRepository202610093 = {
  table: 'onboarding_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
