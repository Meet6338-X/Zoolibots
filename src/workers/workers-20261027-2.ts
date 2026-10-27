// Zoolibots platform :: workers module
// feat(reporting): export monthly habitat utilization CSV
// build 2026-10-27 #2

import { z } from 'zod';

export const workersSchema202610272 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Workers202610272 = z.infer<typeof workersSchema202610272>;

export function createWorkers202610272(input: Partial<Workers202610272>): Workers202610272 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-27T10:00:00.000Z',
    ...input,
  } as Workers202610272;
}

export function isWorkers202610272Active(record: Workers202610272): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const workersRepository202610272 = {
  table: 'workers_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
