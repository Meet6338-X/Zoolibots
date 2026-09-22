// Zoolibots platform :: alerts module
// feat(onboarding): seed demo habitat for new organizations
// build 2026-09-22 #2

import { z } from 'zod';

export const alertsSchema202609222 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Alerts202609222 = z.infer<typeof alertsSchema202609222>;

export function createAlerts202609222(input: Partial<Alerts202609222>): Alerts202609222 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-22T10:00:00.000Z',
    ...input,
  } as Alerts202609222;
}

export function isAlerts202609222Active(record: Alerts202609222): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const alertsRepository202609222 = {
  table: 'alerts_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
