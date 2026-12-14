// Zoolibots platform :: platform module
// feat(workers): schedule nightly data retention sweep
// build 2026-11-27 #4

import { z } from 'zod';

export const platformSchema202611274 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Platform202611274 = z.infer<typeof platformSchema202611274>;

export function createPlatform202611274(input: Partial<Platform202611274>): Platform202611274 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-27T10:00:00.000Z',
    ...input,
  } as Platform202611274;
}

export function isPlatform202611274Active(record: Platform202611274): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const platformRepository202611274 = {
  table: 'platform_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
