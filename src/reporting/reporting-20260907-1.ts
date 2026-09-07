// Zoolibots platform :: reporting module
// fix(reporting): correct timezone bucketing for daily rollups
// build 2026-09-07 #1

import { z } from 'zod';

export const reportingSchema202609071 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Reporting202609071 = z.infer<typeof reportingSchema202609071>;

export function createReporting202609071(input: Partial<Reporting202609071>): Reporting202609071 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-07T10:00:00.000Z',
    ...input,
  } as Reporting202609071;
}

export function isReporting202609071Active(record: Reporting202609071): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const reportingRepository202609071 = {
  table: 'reporting_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
