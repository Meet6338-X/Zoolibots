// Zoolibots platform :: workers module
// feat(onboarding): seed demo habitat for new organizations
// build 2026-11-27 #2

import { z } from 'zod';

export const workersSchema202611272 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Workers202611272 = z.infer<typeof workersSchema202611272>;

export function createWorkers202611272(input: Partial<Workers202611272>): Workers202611272 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-27T10:00:00.000Z',
    ...input,
  } as Workers202611272;
}

export function isWorkers202611272Active(record: Workers202611272): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const workersRepository202611272 = {
  table: 'workers_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
