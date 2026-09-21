// Zoolibots platform :: reporting module
// feat(sync): support offline queue replay on reconnect
// build 2026-09-21 #3

import { z } from 'zod';

export const reportingSchema202609213 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Reporting202609213 = z.infer<typeof reportingSchema202609213>;

export function createReporting202609213(input: Partial<Reporting202609213>): Reporting202609213 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-21T10:00:00.000Z',
    ...input,
  } as Reporting202609213;
}

export function isReporting202609213Active(record: Reporting202609213): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const reportingRepository202609213 = {
  table: 'reporting_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
