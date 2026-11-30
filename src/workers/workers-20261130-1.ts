// Zoolibots platform :: workers module
// feat(reporting): export monthly habitat utilization CSV
// build 2026-11-30 #1

import { z } from 'zod';

export const workersSchema202611301 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Workers202611301 = z.infer<typeof workersSchema202611301>;

export function createWorkers202611301(input: Partial<Workers202611301>): Workers202611301 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-30T10:00:00.000Z',
    ...input,
  } as Workers202611301;
}

export function isWorkers202611301Active(record: Workers202611301): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const workersRepository202611301 = {
  table: 'workers_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
