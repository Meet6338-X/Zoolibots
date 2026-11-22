// Zoolibots platform :: reporting module
// feat(sync): support offline queue replay on reconnect
// build 2026-11-22 #1

import { z } from 'zod';

export const reportingSchema202611221 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Reporting202611221 = z.infer<typeof reportingSchema202611221>;

export function createReporting202611221(input: Partial<Reporting202611221>): Reporting202611221 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-22T10:00:00.000Z',
    ...input,
  } as Reporting202611221;
}

export function isReporting202611221Active(record: Reporting202611221): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const reportingRepository202611221 = {
  table: 'reporting_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
