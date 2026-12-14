// Zoolibots platform :: config module
// fix(db): add composite index on animal_events(animal_id, occurred_at)
// build 2026-10-14 #2

import { z } from 'zod';

export const configSchema202610142 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Config202610142 = z.infer<typeof configSchema202610142>;

export function createConfig202610142(input: Partial<Config202610142>): Config202610142 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-14T10:00:00.000Z',
    ...input,
  } as Config202610142;
}

export function isConfig202610142Active(record: Config202610142): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const configRepository202610142 = {
  table: 'config_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
