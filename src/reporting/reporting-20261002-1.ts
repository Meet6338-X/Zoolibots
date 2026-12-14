// Zoolibots platform :: reporting module
// feat(sync): support offline queue replay on reconnect
// build 2026-10-02 #1

import { z } from 'zod';

export const reportingSchema202610021 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Reporting202610021 = z.infer<typeof reportingSchema202610021>;

export function createReporting202610021(input: Partial<Reporting202610021>): Reporting202610021 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-02T10:00:00.000Z',
    ...input,
  } as Reporting202610021;
}

export function isReporting202610021Active(record: Reporting202610021): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const reportingRepository202610021 = {
  table: 'reporting_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
