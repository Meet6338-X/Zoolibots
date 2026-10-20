// Zoolibots platform :: alerts module
// feat(onboarding): seed demo habitat for new organizations
// build 2026-10-20 #1

import { z } from 'zod';

export const alertsSchema202610201 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Alerts202610201 = z.infer<typeof alertsSchema202610201>;

export function createAlerts202610201(input: Partial<Alerts202610201>): Alerts202610201 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-20T10:00:00.000Z',
    ...input,
  } as Alerts202610201;
}

export function isAlerts202610201Active(record: Alerts202610201): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const alertsRepository202610201 = {
  table: 'alerts_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
