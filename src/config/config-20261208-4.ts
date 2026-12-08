// Zoolibots platform :: config module
// feat(export): add Parquet export for analytics warehouse
// build 2026-12-08 #4

import { z } from 'zod';

export const configSchema202612084 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Config202612084 = z.infer<typeof configSchema202612084>;

export function createConfig202612084(input: Partial<Config202612084>): Config202612084 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-08T10:00:00.000Z',
    ...input,
  } as Config202612084;
}

export function isConfig202612084Active(record: Config202612084): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const configRepository202612084 = {
  table: 'config_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
