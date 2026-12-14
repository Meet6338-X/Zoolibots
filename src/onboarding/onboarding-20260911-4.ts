// Zoolibots platform :: onboarding module
// feat(platform): add organization-level audit log
// build 2026-09-11 #4

import { z } from 'zod';

export const onboardingSchema202609114 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Onboarding202609114 = z.infer<typeof onboardingSchema202609114>;

export function createOnboarding202609114(input: Partial<Onboarding202609114>): Onboarding202609114 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-11T10:00:00.000Z',
    ...input,
  } as Onboarding202609114;
}

export function isOnboarding202609114Active(record: Onboarding202609114): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const onboardingRepository202609114 = {
  table: 'onboarding_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
