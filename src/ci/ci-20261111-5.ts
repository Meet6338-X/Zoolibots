// Zoolibots platform :: ci module
// feat(telemetry): compress collar batches with gzip
// build 2026-11-11 #5

import { z } from 'zod';

export const ciSchema202611115 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ci202611115 = z.infer<typeof ciSchema202611115>;

export function createCi202611115(input: Partial<Ci202611115>): Ci202611115 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-11T10:00:00.000Z',
    ...input,
  } as Ci202611115;
}

export function isCi202611115Active(record: Ci202611115): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ciRepository202611115 = {
  table: 'ci_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
