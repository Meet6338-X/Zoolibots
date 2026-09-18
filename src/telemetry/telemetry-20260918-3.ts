// Zoolibots platform :: telemetry module
// fix(api): return 409 on duplicate collar assignment
// build 2026-09-18 #3

import { z } from 'zod';

export const telemetrySchema202609183 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Telemetry202609183 = z.infer<typeof telemetrySchema202609183>;

export function createTelemetry202609183(input: Partial<Telemetry202609183>): Telemetry202609183 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-18T10:00:00.000Z',
    ...input,
  } as Telemetry202609183;
}

export function isTelemetry202609183Active(record: Telemetry202609183): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const telemetryRepository202609183 = {
  table: 'telemetry_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
