// Zoolibots platform :: workers module
// feat(reporting): export monthly habitat utilization CSV
// build 2026-09-29 #3

import { z } from 'zod';

export const workersSchema202609293 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Workers202609293 = z.infer<typeof workersSchema202609293>;

export function createWorkers202609293(input: Partial<Workers202609293>): Workers202609293 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-29T10:00:00.000Z',
    ...input,
  } as Workers202609293;
}

export function isWorkers202609293Active(record: Workers202609293): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const workersRepository202609293 = {
  table: 'workers_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
