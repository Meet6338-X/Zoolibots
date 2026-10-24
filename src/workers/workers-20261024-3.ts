// Zoolibots platform :: workers module
// feat(onboarding): seed demo habitat for new organizations
// build 2026-10-24 #3

import { z } from 'zod';

export const workersSchema202610243 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Workers202610243 = z.infer<typeof workersSchema202610243>;

export function createWorkers202610243(input: Partial<Workers202610243>): Workers202610243 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-24T10:00:00.000Z',
    ...input,
  } as Workers202610243;
}

export function isWorkers202610243Active(record: Workers202610243): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const workersRepository202610243 = {
  table: 'workers_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
