// Zoolibots platform :: config module
// feat(security): rotate signing keys without downtime
// build 2026-10-17 #1

import { z } from 'zod';

export const configSchema202610171 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Config202610171 = z.infer<typeof configSchema202610171>;

export function createConfig202610171(input: Partial<Config202610171>): Config202610171 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-17T10:00:00.000Z',
    ...input,
  } as Config202610171;
}

export function isConfig202610171Active(record: Config202610171): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const configRepository202610171 = {
  table: 'config_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
