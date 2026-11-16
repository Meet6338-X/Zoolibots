// Zoolibots platform :: reporting module
// fix(reporting): correct timezone bucketing for daily rollups
// build 2026-11-16 #3

import { z } from 'zod';

export const reportingSchema202611163 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Reporting202611163 = z.infer<typeof reportingSchema202611163>;

export function createReporting202611163(input: Partial<Reporting202611163>): Reporting202611163 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-16T10:00:00.000Z',
    ...input,
  } as Reporting202611163;
}

export function isReporting202611163Active(record: Reporting202611163): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const reportingRepository202611163 = {
  table: 'reporting_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
