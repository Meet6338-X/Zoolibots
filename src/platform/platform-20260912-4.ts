// Zoolibots platform :: platform module
// docs(architecture): document ingestion-to-alert pipeline
// build 2026-09-12 #4

import { z } from 'zod';

export const platformSchema202609124 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Platform202609124 = z.infer<typeof platformSchema202609124>;

export function createPlatform202609124(input: Partial<Platform202609124>): Platform202609124 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-12T10:00:00.000Z',
    ...input,
  } as Platform202609124;
}

export function isPlatform202609124Active(record: Platform202609124): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const platformRepository202609124 = {
  table: 'platform_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
