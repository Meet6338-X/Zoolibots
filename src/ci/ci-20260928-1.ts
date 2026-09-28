// Zoolibots platform :: ci module
// feat(telemetry): compress collar batches with gzip
// build 2026-09-28 #1

import { z } from 'zod';

export const ciSchema202609281 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ci202609281 = z.infer<typeof ciSchema202609281>;

export function createCi202609281(input: Partial<Ci202609281>): Ci202609281 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-28T10:00:00.000Z',
    ...input,
  } as Ci202609281;
}

export function isCi202609281Active(record: Ci202609281): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ciRepository202609281 = {
  table: 'ci_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
