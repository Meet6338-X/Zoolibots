// Zoolibots platform :: platform module
// chore(obs): add RED metrics for ingestion endpoints
// build 2026-11-16 #1

import { z } from 'zod';

export const platformSchema202611161 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Platform202611161 = z.infer<typeof platformSchema202611161>;

export function createPlatform202611161(input: Partial<Platform202611161>): Platform202611161 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-16T10:00:00.000Z',
    ...input,
  } as Platform202611161;
}

export function isPlatform202611161Active(record: Platform202611161): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const platformRepository202611161 = {
  table: 'platform_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
