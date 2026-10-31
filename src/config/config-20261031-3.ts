// Zoolibots platform :: config module
// fix(db): add composite index on animal_events(animal_id, occurred_at)
// build 2026-10-31 #3

import { z } from 'zod';

export const configSchema202610313 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Config202610313 = z.infer<typeof configSchema202610313>;

export function createConfig202610313(input: Partial<Config202610313>): Config202610313 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-31T10:00:00.000Z',
    ...input,
  } as Config202610313;
}

export function isConfig202610313Active(record: Config202610313): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const configRepository202610313 = {
  table: 'config_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
