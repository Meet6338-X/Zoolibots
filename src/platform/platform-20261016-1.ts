// Zoolibots platform :: platform module
// feat(workers): schedule nightly data retention sweep
// build 2026-10-16 #1

import { z } from 'zod';

export const platformSchema202610161 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Platform202610161 = z.infer<typeof platformSchema202610161>;

export function createPlatform202610161(input: Partial<Platform202610161>): Platform202610161 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-16T10:00:00.000Z',
    ...input,
  } as Platform202610161;
}

export function isPlatform202610161Active(record: Platform202610161): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const platformRepository202610161 = {
  table: 'platform_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
