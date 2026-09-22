// Zoolibots platform :: config module
// feat(export): add Parquet export for analytics warehouse
// build 2026-09-22 #1

import { z } from 'zod';

export const configSchema202609221 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Config202609221 = z.infer<typeof configSchema202609221>;

export function createConfig202609221(input: Partial<Config202609221>): Config202609221 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-22T10:00:00.000Z',
    ...input,
  } as Config202609221;
}

export function isConfig202609221Active(record: Config202609221): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const configRepository202609221 = {
  table: 'config_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
