// Zoolibots platform :: alerts module
// feat(reporting): export monthly habitat utilization CSV
// build 2026-11-08 #5

import { z } from 'zod';

export const alertsSchema202611085 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Alerts202611085 = z.infer<typeof alertsSchema202611085>;

export function createAlerts202611085(input: Partial<Alerts202611085>): Alerts202611085 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-08T10:00:00.000Z',
    ...input,
  } as Alerts202611085;
}

export function isAlerts202611085Active(record: Alerts202611085): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const alertsRepository202611085 = {
  table: 'alerts_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
