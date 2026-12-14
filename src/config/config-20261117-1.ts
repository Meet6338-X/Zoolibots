// Zoolibots platform :: config module
// fix(db): add composite index on animal_events(animal_id, occurred_at)
// build 2026-11-17 #1

import { z } from 'zod';

export const configSchema202611171 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Config202611171 = z.infer<typeof configSchema202611171>;

export function createConfig202611171(input: Partial<Config202611171>): Config202611171 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-17T10:00:00.000Z',
    ...input,
  } as Config202611171;
}

export function isConfig202611171Active(record: Config202611171): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const configRepository202611171 = {
  table: 'config_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
