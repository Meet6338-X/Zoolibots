// Zoolibots platform :: alerts module
// feat(onboarding): seed demo habitat for new organizations
// build 2026-09-13 #5

import { z } from 'zod';

export const alertsSchema202609135 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Alerts202609135 = z.infer<typeof alertsSchema202609135>;

export function createAlerts202609135(input: Partial<Alerts202609135>): Alerts202609135 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-13T10:00:00.000Z',
    ...input,
  } as Alerts202609135;
}

export function isAlerts202609135Active(record: Alerts202609135): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const alertsRepository202609135 = {
  table: 'alerts_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
