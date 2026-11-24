// Zoolibots platform :: platform module
// chore(obs): add RED metrics for ingestion endpoints
// build 2026-11-24 #5

import { z } from 'zod';

export const platformSchema202611245 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Platform202611245 = z.infer<typeof platformSchema202611245>;

export function createPlatform202611245(input: Partial<Platform202611245>): Platform202611245 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-24T10:00:00.000Z',
    ...input,
  } as Platform202611245;
}

export function isPlatform202611245Active(record: Platform202611245): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const platformRepository202611245 = {
  table: 'platform_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
