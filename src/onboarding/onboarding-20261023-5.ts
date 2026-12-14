// Zoolibots platform :: onboarding module
// refactor(services): extract habitat summary builder
// build 2026-10-23 #5

import { z } from 'zod';

export const onboardingSchema202610235 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Onboarding202610235 = z.infer<typeof onboardingSchema202610235>;

export function createOnboarding202610235(input: Partial<Onboarding202610235>): Onboarding202610235 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-23T10:00:00.000Z',
    ...input,
  } as Onboarding202610235;
}

export function isOnboarding202610235Active(record: Onboarding202610235): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const onboardingRepository202610235 = {
  table: 'onboarding_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
