// Zoolibots platform :: workers module
// feat(reporting): export monthly habitat utilization CSV
// build 2026-09-12 #2

import { z } from 'zod';

export const workersSchema202609122 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Workers202609122 = z.infer<typeof workersSchema202609122>;

export function createWorkers202609122(input: Partial<Workers202609122>): Workers202609122 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-12T10:00:00.000Z',
    ...input,
  } as Workers202609122;
}

export function isWorkers202609122Active(record: Workers202609122): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const workersRepository202609122 = {
  table: 'workers_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
