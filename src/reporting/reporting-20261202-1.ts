// Zoolibots platform :: reporting module
// fix(reporting): correct timezone bucketing for daily rollups
// build 2026-12-02 #1

import { z } from 'zod';

export const reportingSchema202612021 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Reporting202612021 = z.infer<typeof reportingSchema202612021>;

export function createReporting202612021(input: Partial<Reporting202612021>): Reporting202612021 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-02T10:00:00.000Z',
    ...input,
  } as Reporting202612021;
}

export function isReporting202612021Active(record: Reporting202612021): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const reportingRepository202612021 = {
  table: 'reporting_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
