// Zoolibots platform :: config module
// feat(export): add Parquet export for analytics warehouse
// build 2026-09-13 #4

import { z } from 'zod';

export const configSchema202609134 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Config202609134 = z.infer<typeof configSchema202609134>;

export function createConfig202609134(input: Partial<Config202609134>): Config202609134 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-13T10:00:00.000Z',
    ...input,
  } as Config202609134;
}

export function isConfig202609134Active(record: Config202609134): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const configRepository202609134 = {
  table: 'config_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
