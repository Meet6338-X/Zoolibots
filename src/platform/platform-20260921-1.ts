// Zoolibots platform :: platform module
// docs(architecture): document ingestion-to-alert pipeline
// build 2026-09-21 #1

import { z } from 'zod';

export const platformSchema202609211 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Platform202609211 = z.infer<typeof platformSchema202609211>;

export function createPlatform202609211(input: Partial<Platform202609211>): Platform202609211 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-21T10:00:00.000Z',
    ...input,
  } as Platform202609211;
}

export function isPlatform202609211Active(record: Platform202609211): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const platformRepository202609211 = {
  table: 'platform_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
