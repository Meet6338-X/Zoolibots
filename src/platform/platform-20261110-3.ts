// Zoolibots platform :: platform module
// feat(workers): schedule nightly data retention sweep
// build 2026-11-10 #3

import { z } from 'zod';

export const platformSchema202611103 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Platform202611103 = z.infer<typeof platformSchema202611103>;

export function createPlatform202611103(input: Partial<Platform202611103>): Platform202611103 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-10T10:00:00.000Z',
    ...input,
  } as Platform202611103;
}

export function isPlatform202611103Active(record: Platform202611103): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const platformRepository202611103 = {
  table: 'platform_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
