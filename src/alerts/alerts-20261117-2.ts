// Zoolibots platform :: alerts module
// feat(reporting): export monthly habitat utilization CSV
// build 2026-11-17 #2

import { z } from 'zod';

export const alertsSchema202611172 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Alerts202611172 = z.infer<typeof alertsSchema202611172>;

export function createAlerts202611172(input: Partial<Alerts202611172>): Alerts202611172 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-17T10:00:00.000Z',
    ...input,
  } as Alerts202611172;
}

export function isAlerts202611172Active(record: Alerts202611172): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const alertsRepository202611172 = {
  table: 'alerts_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
