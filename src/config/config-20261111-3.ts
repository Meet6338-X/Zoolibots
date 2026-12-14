// Zoolibots platform :: config module
// feat(security): rotate signing keys without downtime
// build 2026-11-11 #3

import { z } from 'zod';

export const configSchema202611113 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Config202611113 = z.infer<typeof configSchema202611113>;

export function createConfig202611113(input: Partial<Config202611113>): Config202611113 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-11T10:00:00.000Z',
    ...input,
  } as Config202611113;
}

export function isConfig202611113Active(record: Config202611113): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const configRepository202611113 = {
  table: 'config_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
