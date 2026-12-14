// Zoolibots platform :: workers module
// test(e2e): cover operator alert acknowledgement flow
// build 2026-09-15 #1

import { z } from 'zod';

export const workersSchema202609151 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Workers202609151 = z.infer<typeof workersSchema202609151>;

export function createWorkers202609151(input: Partial<Workers202609151>): Workers202609151 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-15T10:00:00.000Z',
    ...input,
  } as Workers202609151;
}

export function isWorkers202609151Active(record: Workers202609151): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const workersRepository202609151 = {
  table: 'workers_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
