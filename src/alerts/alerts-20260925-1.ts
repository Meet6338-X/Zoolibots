// Zoolibots platform :: alerts module
// feat(reporting): export monthly habitat utilization CSV
// build 2026-09-25 #1

import { z } from 'zod';

export const alertsSchema202609251 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Alerts202609251 = z.infer<typeof alertsSchema202609251>;

export function createAlerts202609251(input: Partial<Alerts202609251>): Alerts202609251 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-25T10:00:00.000Z',
    ...input,
  } as Alerts202609251;
}

export function isAlerts202609251Active(record: Alerts202609251): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const alertsRepository202609251 = {
  table: 'alerts_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
