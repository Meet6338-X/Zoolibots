// Zoolibots platform :: workers module
// feat(reporting): export monthly habitat utilization CSV
// build 2026-12-07 #2

import { z } from 'zod';

export const workersSchema202612072 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Workers202612072 = z.infer<typeof workersSchema202612072>;

export function createWorkers202612072(input: Partial<Workers202612072>): Workers202612072 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-07T10:00:00.000Z',
    ...input,
  } as Workers202612072;
}

export function isWorkers202612072Active(record: Workers202612072): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const workersRepository202612072 = {
  table: 'workers_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
