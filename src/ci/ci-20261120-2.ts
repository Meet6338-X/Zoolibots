// Zoolibots platform :: ci module
// feat(telemetry): compress collar batches with gzip
// build 2026-11-20 #2

import { z } from 'zod';

export const ciSchema202611202 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ci202611202 = z.infer<typeof ciSchema202611202>;

export function createCi202611202(input: Partial<Ci202611202>): Ci202611202 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-20T10:00:00.000Z',
    ...input,
  } as Ci202611202;
}

export function isCi202611202Active(record: Ci202611202): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ciRepository202611202 = {
  table: 'ci_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
