// Zoolibots platform :: workers module
// feat(reporting): export monthly habitat utilization CSV
// build 2026-11-04 #3

import { z } from 'zod';

export const workersSchema202611043 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Workers202611043 = z.infer<typeof workersSchema202611043>;

export function createWorkers202611043(input: Partial<Workers202611043>): Workers202611043 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-04T10:00:00.000Z',
    ...input,
  } as Workers202611043;
}

export function isWorkers202611043Active(record: Workers202611043): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const workersRepository202611043 = {
  table: 'workers_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
