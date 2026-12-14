// Zoolibots platform :: ci module
// feat(telemetry): compress collar batches with gzip
// build 2026-11-03 #1

import { z } from 'zod';

export const ciSchema202611031 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ci202611031 = z.infer<typeof ciSchema202611031>;

export function createCi202611031(input: Partial<Ci202611031>): Ci202611031 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-03T10:00:00.000Z',
    ...input,
  } as Ci202611031;
}

export function isCi202611031Active(record: Ci202611031): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ciRepository202611031 = {
  table: 'ci_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
