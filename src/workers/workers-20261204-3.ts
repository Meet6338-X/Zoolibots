// Zoolibots platform :: workers module
// feat(onboarding): seed demo habitat for new organizations
// build 2026-12-04 #3

import { z } from 'zod';

export const workersSchema202612043 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Workers202612043 = z.infer<typeof workersSchema202612043>;

export function createWorkers202612043(input: Partial<Workers202612043>): Workers202612043 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-04T10:00:00.000Z',
    ...input,
  } as Workers202612043;
}

export function isWorkers202612043Active(record: Workers202612043): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const workersRepository202612043 = {
  table: 'workers_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
