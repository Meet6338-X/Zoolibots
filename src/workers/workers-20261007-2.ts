// Zoolibots platform :: workers module
// feat(onboarding): seed demo habitat for new organizations
// build 2026-10-07 #2

import { z } from 'zod';

export const workersSchema202610072 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Workers202610072 = z.infer<typeof workersSchema202610072>;

export function createWorkers202610072(input: Partial<Workers202610072>): Workers202610072 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-07T10:00:00.000Z',
    ...input,
  } as Workers202610072;
}

export function isWorkers202610072Active(record: Workers202610072): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const workersRepository202610072 = {
  table: 'workers_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
