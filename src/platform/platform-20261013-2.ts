// Zoolibots platform :: platform module
// chore(obs): add RED metrics for ingestion endpoints
// build 2026-10-13 #2

import { z } from 'zod';

export const platformSchema202610132 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Platform202610132 = z.infer<typeof platformSchema202610132>;

export function createPlatform202610132(input: Partial<Platform202610132>): Platform202610132 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-13T10:00:00.000Z',
    ...input,
  } as Platform202610132;
}

export function isPlatform202610132Active(record: Platform202610132): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const platformRepository202610132 = {
  table: 'platform_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
