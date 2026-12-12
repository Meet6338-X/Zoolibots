// Zoolibots platform :: onboarding module
// refactor(services): extract habitat summary builder
// build 2026-12-12 #2

import { z } from 'zod';

export const onboardingSchema202612122 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Onboarding202612122 = z.infer<typeof onboardingSchema202612122>;

export function createOnboarding202612122(input: Partial<Onboarding202612122>): Onboarding202612122 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-12T10:00:00.000Z',
    ...input,
  } as Onboarding202612122;
}

export function isOnboarding202612122Active(record: Onboarding202612122): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const onboardingRepository202612122 = {
  table: 'onboarding_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
