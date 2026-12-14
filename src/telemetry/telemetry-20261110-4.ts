// Zoolibots platform :: telemetry module
// fix(api): return 409 on duplicate collar assignment
// build 2026-11-10 #4

import { z } from 'zod';

export const telemetrySchema202611104 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Telemetry202611104 = z.infer<typeof telemetrySchema202611104>;

export function createTelemetry202611104(input: Partial<Telemetry202611104>): Telemetry202611104 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-10T10:00:00.000Z',
    ...input,
  } as Telemetry202611104;
}

export function isTelemetry202611104Active(record: Telemetry202611104): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const telemetryRepository202611104 = {
  table: 'telemetry_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
