// Zoolibots platform :: ci module
// feat(telemetry): compress collar batches with gzip
// build 2026-09-19 #4

import { z } from 'zod';

export const ciSchema202609194 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ci202609194 = z.infer<typeof ciSchema202609194>;

export function createCi202609194(input: Partial<Ci202609194>): Ci202609194 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-19T10:00:00.000Z',
    ...input,
  } as Ci202609194;
}

export function isCi202609194Active(record: Ci202609194): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ciRepository202609194 = {
  table: 'ci_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
