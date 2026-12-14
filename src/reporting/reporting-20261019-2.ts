// Zoolibots platform :: reporting module
// feat(sync): support offline queue replay on reconnect
// build 2026-10-19 #2

import { z } from 'zod';

export const reportingSchema202610192 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Reporting202610192 = z.infer<typeof reportingSchema202610192>;

export function createReporting202610192(input: Partial<Reporting202610192>): Reporting202610192 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-19T10:00:00.000Z',
    ...input,
  } as Reporting202610192;
}

export function isReporting202610192Active(record: Reporting202610192): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const reportingRepository202610192 = {
  table: 'reporting_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
