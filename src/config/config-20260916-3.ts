// Zoolibots platform :: config module
// fix(db): add composite index on animal_events(animal_id, occurred_at)
// build 2026-09-16 #3

import { z } from 'zod';

export const configSchema202609163 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Config202609163 = z.infer<typeof configSchema202609163>;

export function createConfig202609163(input: Partial<Config202609163>): Config202609163 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-16T10:00:00.000Z',
    ...input,
  } as Config202609163;
}

export function isConfig202609163Active(record: Config202609163): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const configRepository202609163 = {
  table: 'config_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
