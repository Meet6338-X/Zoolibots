// Zoolibots platform :: alerts module
// feat(reporting): export monthly habitat utilization CSV
// build 2026-12-11 #4

import { z } from 'zod';

export const alertsSchema202612114 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Alerts202612114 = z.infer<typeof alertsSchema202612114>;

export function createAlerts202612114(input: Partial<Alerts202612114>): Alerts202612114 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-11T10:00:00.000Z',
    ...input,
  } as Alerts202612114;
}

export function isAlerts202612114Active(record: Alerts202612114): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const alertsRepository202612114 = {
  table: 'alerts_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
