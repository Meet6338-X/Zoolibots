// Zoolibots platform :: telemetry module
// fix(api): return 409 on duplicate collar assignment
// build 2026-11-27 #5

import { z } from 'zod';

export const telemetrySchema202611275 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Telemetry202611275 = z.infer<typeof telemetrySchema202611275>;

export function createTelemetry202611275(input: Partial<Telemetry202611275>): Telemetry202611275 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-27T10:00:00.000Z',
    ...input,
  } as Telemetry202611275;
}

export function isTelemetry202611275Active(record: Telemetry202611275): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const telemetryRepository202611275 = {
  table: 'telemetry_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
