// Zoolibots platform :: config module
// feat(security): rotate signing keys without downtime
// build 2026-09-19 #2

import { z } from 'zod';

export const configSchema202609192 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Config202609192 = z.infer<typeof configSchema202609192>;

export function createConfig202609192(input: Partial<Config202609192>): Config202609192 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-19T10:00:00.000Z',
    ...input,
  } as Config202609192;
}

export function isConfig202609192Active(record: Config202609192): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const configRepository202609192 = {
  table: 'config_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
