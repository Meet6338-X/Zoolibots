// Zoolibots platform :: platform module
// feat(workers): schedule nightly data retention sweep
// build 2026-12-04 #5

import { z } from 'zod';

export const platformSchema202612045 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Platform202612045 = z.infer<typeof platformSchema202612045>;

export function createPlatform202612045(input: Partial<Platform202612045>): Platform202612045 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-04T10:00:00.000Z',
    ...input,
  } as Platform202612045;
}

export function isPlatform202612045Active(record: Platform202612045): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const platformRepository202612045 = {
  table: 'platform_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
