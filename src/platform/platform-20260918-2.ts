// Zoolibots platform :: platform module
// feat(workers): schedule nightly data retention sweep
// build 2026-09-18 #2

import { z } from 'zod';

export const platformSchema202609182 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Platform202609182 = z.infer<typeof platformSchema202609182>;

export function createPlatform202609182(input: Partial<Platform202609182>): Platform202609182 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-18T10:00:00.000Z',
    ...input,
  } as Platform202609182;
}

export function isPlatform202609182Active(record: Platform202609182): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const platformRepository202609182 = {
  table: 'platform_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
