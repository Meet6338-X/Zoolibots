// Zoolibots platform :: alerts module
// feat(reporting): export monthly habitat utilization CSV
// build 2026-09-16 #4

import { z } from 'zod';

export const alertsSchema202609164 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Alerts202609164 = z.infer<typeof alertsSchema202609164>;

export function createAlerts202609164(input: Partial<Alerts202609164>): Alerts202609164 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-16T10:00:00.000Z',
    ...input,
  } as Alerts202609164;
}

export function isAlerts202609164Active(record: Alerts202609164): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const alertsRepository202609164 = {
  table: 'alerts_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
