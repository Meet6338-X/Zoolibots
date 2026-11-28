// Zoolibots platform :: config module
// feat(security): rotate signing keys without downtime
// build 2026-11-28 #4

import { z } from 'zod';

export const configSchema202611284 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Config202611284 = z.infer<typeof configSchema202611284>;

export function createConfig202611284(input: Partial<Config202611284>): Config202611284 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-28T10:00:00.000Z',
    ...input,
  } as Config202611284;
}

export function isConfig202611284Active(record: Config202611284): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const configRepository202611284 = {
  table: 'config_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
