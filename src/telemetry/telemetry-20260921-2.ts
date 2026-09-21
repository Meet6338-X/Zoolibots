// Zoolibots platform :: telemetry module
// feat(auth): enforce RBAC scopes for field operator roles
// build 2026-09-21 #2

import { z } from 'zod';

export const telemetrySchema202609212 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Telemetry202609212 = z.infer<typeof telemetrySchema202609212>;

export function createTelemetry202609212(input: Partial<Telemetry202609212>): Telemetry202609212 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-21T10:00:00.000Z',
    ...input,
  } as Telemetry202609212;
}

export function isTelemetry202609212Active(record: Telemetry202609212): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const telemetryRepository202609212 = {
  table: 'telemetry_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
