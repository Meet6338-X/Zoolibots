// Zoolibots platform :: reporting module
// fix(reporting): correct timezone bucketing for daily rollups
// build 2026-09-24 #2

import { z } from 'zod';

export const reportingSchema202609242 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Reporting202609242 = z.infer<typeof reportingSchema202609242>;

export function createReporting202609242(input: Partial<Reporting202609242>): Reporting202609242 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-24T10:00:00.000Z',
    ...input,
  } as Reporting202609242;
}

export function isReporting202609242Active(record: Reporting202609242): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const reportingRepository202609242 = {
  table: 'reporting_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
