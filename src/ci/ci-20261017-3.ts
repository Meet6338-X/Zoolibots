// Zoolibots platform :: ci module
// feat(telemetry): compress collar batches with gzip
// build 2026-10-17 #3

import { z } from 'zod';

export const ciSchema202610173 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ci202610173 = z.infer<typeof ciSchema202610173>;

export function createCi202610173(input: Partial<Ci202610173>): Ci202610173 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-17T10:00:00.000Z',
    ...input,
  } as Ci202610173;
}

export function isCi202610173Active(record: Ci202610173): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const ciRepository202610173 = {
  table: 'ci_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
