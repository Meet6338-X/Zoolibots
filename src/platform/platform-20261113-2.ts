// Zoolibots platform :: platform module
// docs(architecture): document ingestion-to-alert pipeline
// build 2026-11-13 #2

import { z } from 'zod';

export const platformSchema202611132 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Platform202611132 = z.infer<typeof platformSchema202611132>;

export function createPlatform202611132(input: Partial<Platform202611132>): Platform202611132 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-13T10:00:00.000Z',
    ...input,
  } as Platform202611132;
}

export function isPlatform202611132Active(record: Platform202611132): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const platformRepository202611132 = {
  table: 'platform_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
