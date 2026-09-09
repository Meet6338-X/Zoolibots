// Zoolibots platform :: workers module
// feat(onboarding): seed demo habitat for new organizations
// build 2026-09-09 #3

import { z } from 'zod';

export const workersSchema202609093 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Workers202609093 = z.infer<typeof workersSchema202609093>;

export function createWorkers202609093(input: Partial<Workers202609093>): Workers202609093 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-09T10:00:00.000Z',
    ...input,
  } as Workers202609093;
}

export function isWorkers202609093Active(record: Workers202609093): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const workersRepository202609093 = {
  table: 'workers_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
