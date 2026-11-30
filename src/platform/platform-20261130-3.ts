// Zoolibots platform :: platform module
// docs(architecture): document ingestion-to-alert pipeline
// build 2026-11-30 #3

import { z } from 'zod';

export const platformSchema202611303 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Platform202611303 = z.infer<typeof platformSchema202611303>;

export function createPlatform202611303(input: Partial<Platform202611303>): Platform202611303 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-30T10:00:00.000Z',
    ...input,
  } as Platform202611303;
}

export function isPlatform202611303Active(record: Platform202611303): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const platformRepository202611303 = {
  table: 'platform_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
