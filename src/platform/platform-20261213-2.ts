// Zoolibots platform :: platform module
// feat(workers): schedule nightly data retention sweep
// build 2026-12-13 #2

import { z } from 'zod';

export const platformSchema202612132 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Platform202612132 = z.infer<typeof platformSchema202612132>;

export function createPlatform202612132(input: Partial<Platform202612132>): Platform202612132 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-13T10:00:00.000Z',
    ...input,
  } as Platform202612132;
}

export function isPlatform202612132Active(record: Platform202612132): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const platformRepository202612132 = {
  table: 'platform_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
