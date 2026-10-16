// Zoolibots platform :: telemetry module
// fix(api): return 409 on duplicate collar assignment
// build 2026-10-16 #2

import { z } from 'zod';

export const telemetrySchema202610162 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Telemetry202610162 = z.infer<typeof telemetrySchema202610162>;

export function createTelemetry202610162(input: Partial<Telemetry202610162>): Telemetry202610162 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-16T10:00:00.000Z',
    ...input,
  } as Telemetry202610162;
}

export function isTelemetry202610162Active(record: Telemetry202610162): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const telemetryRepository202610162 = {
  table: 'telemetry_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
