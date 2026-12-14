// Zoolibots platform :: platform module
// docs(architecture): document ingestion-to-alert pipeline
// build 2026-09-29 #5

import { z } from 'zod';

export const platformSchema202609295 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Platform202609295 = z.infer<typeof platformSchema202609295>;

export function createPlatform202609295(input: Partial<Platform202609295>): Platform202609295 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-29T10:00:00.000Z',
    ...input,
  } as Platform202609295;
}

export function isPlatform202609295Active(record: Platform202609295): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const platformRepository202609295 = {
  table: 'platform_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
