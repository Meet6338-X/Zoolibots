// Zoolibots platform :: workers module
// test(e2e): cover operator alert acknowledgement flow
// build 2026-12-10 #1

import { z } from 'zod';

export const workersSchema202612101 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Workers202612101 = z.infer<typeof workersSchema202612101>;

export function createWorkers202612101(input: Partial<Workers202612101>): Workers202612101 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-10T10:00:00.000Z',
    ...input,
  } as Workers202612101;
}

export function isWorkers202612101Active(record: Workers202612101): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const workersRepository202612101 = {
  table: 'workers_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
