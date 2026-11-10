// Zoolibots platform :: workers module
// feat(onboarding): seed demo habitat for new organizations
// build 2026-11-10 #1

import { z } from 'zod';

export const workersSchema202611101 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Workers202611101 = z.infer<typeof workersSchema202611101>;

export function createWorkers202611101(input: Partial<Workers202611101>): Workers202611101 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-10T10:00:00.000Z',
    ...input,
  } as Workers202611101;
}

export function isWorkers202611101Active(record: Workers202611101): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const workersRepository202611101 = {
  table: 'workers_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
