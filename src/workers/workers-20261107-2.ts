// Zoolibots platform :: workers module
// test(e2e): cover operator alert acknowledgement flow
// build 2026-11-07 #2

import { z } from 'zod';

export const workersSchema202611072 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Workers202611072 = z.infer<typeof workersSchema202611072>;

export function createWorkers202611072(input: Partial<Workers202611072>): Workers202611072 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-07T10:00:00.000Z',
    ...input,
  } as Workers202611072;
}

export function isWorkers202611072Active(record: Workers202611072): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const workersRepository202611072 = {
  table: 'workers_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
