// Zoolibots platform :: telemetry module
// fix(api): return 409 on duplicate collar assignment
// build 2026-11-19 #1

import { z } from 'zod';

export const telemetrySchema202611191 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Telemetry202611191 = z.infer<typeof telemetrySchema202611191>;

export function createTelemetry202611191(input: Partial<Telemetry202611191>): Telemetry202611191 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-19T10:00:00.000Z',
    ...input,
  } as Telemetry202611191;
}

export function isTelemetry202611191Active(record: Telemetry202611191): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const telemetryRepository202611191 = {
  table: 'telemetry_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
