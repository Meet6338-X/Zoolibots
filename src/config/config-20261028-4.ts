// Zoolibots platform :: config module
// feat(export): add Parquet export for analytics warehouse
// build 2026-10-28 #4

import { z } from 'zod';

export const configSchema202610284 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Config202610284 = z.infer<typeof configSchema202610284>;

export function createConfig202610284(input: Partial<Config202610284>): Config202610284 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-28T10:00:00.000Z',
    ...input,
  } as Config202610284;
}

export function isConfig202610284Active(record: Config202610284): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const configRepository202610284 = {
  table: 'config_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
