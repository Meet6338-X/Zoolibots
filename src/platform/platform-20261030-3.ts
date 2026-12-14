// Zoolibots platform :: platform module
// chore(obs): add RED metrics for ingestion endpoints
// build 2026-10-30 #3

import { z } from 'zod';

export const platformSchema202610303 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Platform202610303 = z.infer<typeof platformSchema202610303>;

export function createPlatform202610303(input: Partial<Platform202610303>): Platform202610303 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-30T10:00:00.000Z',
    ...input,
  } as Platform202610303;
}

export function isPlatform202610303Active(record: Platform202610303): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const platformRepository202610303 = {
  table: 'platform_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
