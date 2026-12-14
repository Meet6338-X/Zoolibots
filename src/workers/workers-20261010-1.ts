// Zoolibots platform :: workers module
// feat(reporting): export monthly habitat utilization CSV
// build 2026-10-10 #1

import { z } from 'zod';

export const workersSchema202610101 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Workers202610101 = z.infer<typeof workersSchema202610101>;

export function createWorkers202610101(input: Partial<Workers202610101>): Workers202610101 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-10T10:00:00.000Z',
    ...input,
  } as Workers202610101;
}

export function isWorkers202610101Active(record: Workers202610101): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const workersRepository202610101 = {
  table: 'workers_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
