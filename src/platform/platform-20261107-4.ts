// Zoolibots platform :: platform module
// chore(obs): add RED metrics for ingestion endpoints
// build 2026-11-07 #4

import { z } from 'zod';

export const platformSchema202611074 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Platform202611074 = z.infer<typeof platformSchema202611074>;

export function createPlatform202611074(input: Partial<Platform202611074>): Platform202611074 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-07T10:00:00.000Z',
    ...input,
  } as Platform202611074;
}

export function isPlatform202611074Active(record: Platform202611074): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const platformRepository202611074 = {
  table: 'platform_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
