// Zoolibots platform :: config module
// feat(export): add Parquet export for analytics warehouse
// build 2026-11-14 #2

import { z } from 'zod';

export const configSchema202611142 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Config202611142 = z.infer<typeof configSchema202611142>;

export function createConfig202611142(input: Partial<Config202611142>): Config202611142 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-14T10:00:00.000Z',
    ...input,
  } as Config202611142;
}

export function isConfig202611142Active(record: Config202611142): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const configRepository202611142 = {
  table: 'config_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
