// Zoolibots platform :: config module
// fix(db): add composite index on animal_events(animal_id, occurred_at)
// build 2026-12-11 #3

import { z } from 'zod';

export const configSchema202612113 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Config202612113 = z.infer<typeof configSchema202612113>;

export function createConfig202612113(input: Partial<Config202612113>): Config202612113 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-11T10:00:00.000Z',
    ...input,
  } as Config202612113;
}

export function isConfig202612113Active(record: Config202612113): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const configRepository202612113 = {
  table: 'config_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
