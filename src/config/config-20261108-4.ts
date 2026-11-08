// Zoolibots platform :: config module
// fix(db): add composite index on animal_events(animal_id, occurred_at)
// build 2026-11-08 #4

import { z } from 'zod';

export const configSchema202611084 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Config202611084 = z.infer<typeof configSchema202611084>;

export function createConfig202611084(input: Partial<Config202611084>): Config202611084 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-08T10:00:00.000Z',
    ...input,
  } as Config202611084;
}

export function isConfig202611084Active(record: Config202611084): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const configRepository202611084 = {
  table: 'config_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
