// Zoolibots platform :: config module
// feat(security): rotate signing keys without downtime
// build 2026-10-08 #4

import { z } from 'zod';

export const configSchema202610084 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Config202610084 = z.infer<typeof configSchema202610084>;

export function createConfig202610084(input: Partial<Config202610084>): Config202610084 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-08T10:00:00.000Z',
    ...input,
  } as Config202610084;
}

export function isConfig202610084Active(record: Config202610084): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const configRepository202610084 = {
  table: 'config_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
