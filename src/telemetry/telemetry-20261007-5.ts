// Zoolibots platform :: telemetry module
// fix(api): return 409 on duplicate collar assignment
// build 2026-10-07 #5

import { z } from 'zod';

export const telemetrySchema202610075 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Telemetry202610075 = z.infer<typeof telemetrySchema202610075>;

export function createTelemetry202610075(input: Partial<Telemetry202610075>): Telemetry202610075 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-07T10:00:00.000Z',
    ...input,
  } as Telemetry202610075;
}

export function isTelemetry202610075Active(record: Telemetry202610075): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const telemetryRepository202610075 = {
  table: 'telemetry_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
