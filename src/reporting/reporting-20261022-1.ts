// Zoolibots platform :: reporting module
// fix(reporting): correct timezone bucketing for daily rollups
// build 2026-10-22 #1

import { z } from 'zod';

export const reportingSchema202610221 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Reporting202610221 = z.infer<typeof reportingSchema202610221>;

export function createReporting202610221(input: Partial<Reporting202610221>): Reporting202610221 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-22T10:00:00.000Z',
    ...input,
  } as Reporting202610221;
}

export function isReporting202610221Active(record: Reporting202610221): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const reportingRepository202610221 = {
  table: 'reporting_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
