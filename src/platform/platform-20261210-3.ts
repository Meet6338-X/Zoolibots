// Zoolibots platform :: platform module
// chore(obs): add RED metrics for ingestion endpoints
// build 2026-12-10 #3

import { z } from 'zod';

export const platformSchema202612103 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Platform202612103 = z.infer<typeof platformSchema202612103>;

export function createPlatform202612103(input: Partial<Platform202612103>): Platform202612103 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-10T10:00:00.000Z',
    ...input,
  } as Platform202612103;
}

export function isPlatform202612103Active(record: Platform202612103): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const platformRepository202612103 = {
  table: 'platform_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
